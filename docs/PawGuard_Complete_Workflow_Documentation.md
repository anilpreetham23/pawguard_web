# PawGuard Complete Workflow Documentation

### End-to-End Operational Workflow Guide

**Audience:** Developers · QA/Testers · Team Leads · Project Managers · New Team Members

**Source:** PawGuard Project Requirement Report (SRS PG-SRS-2026-V1, App Workflow PG-WF-2026-V1, PRD PG-PRD-2026-V1, Project Overview PG-DOC-2026-V1, Backend Architecture PG-BE-ARCH-2026-V1, Frontend Architecture PG-FE-ARCH-2026-V1, TRD PG-TRD-2026-V1)

---

## 1. Project Overview

**PawGuard** is a unified web and mobile platform built for a multi-region non-profit organisation that rescues, shelters, treats, and rehomes dogs. It replaces fragmented spreadsheets, paper forms, and phone trees with a single, integrated system of record. The guiding vision is simple: *every rescued dog, fully accounted for — from the street to a safe home — with nothing lost in between.*

The platform is organised into **two integrated halves** that share one backend and one data model:

- **Public Service Portal** — the citizen-facing surface (Next.js public website + public mobile app). It enables citizens to report emergency rescues, browse the adoption directory and apply to adopt, use lost-and-found, donate and sponsor dogs, and sign up to volunteer.
- **Internal Operations Hub** — the staff-facing surface (React admin portal + staff/admin mobile apps). It enables staff to manage multi-facility intake, field dispatch and fleet, the veterinary suite, shelter and kennel management, adoption vetting, foster placements, inventory, finance, and reporting.

The **overall business objective** is to carry one continuous value stream through the whole organisation: a single animal record flows without interruption from a public emergency street report, through field rescue, shelter admission, veterinary care and clearance, to a vetted adoption and permanent home. Because the public and internal experiences share one backend, a public action (a rescue report, an adoption application) becomes an internal work item instantly and without re-keying. Structural safety rules — one dog per kennel, one adoption per dog, and no adoption without veterinary clearance — are enforced by the system itself rather than left to staff discipline, and field operations work offline-first so that no data is ever lost.

---

## 2. Overall System Workflow

The following diagram shows the master workflow of the entire system. Everything PawGuard does is a segment of, or a branch from, this path.

```
General Public User / Citizen
             │
             ▼
   Emergency Rescue Report
             │
             ▼
   Rescue Coordinator (verify)
             │
             ▼
   Rescue Agent (field)  ──────►  Dispatch (Agent + Vehicle)
             │
             ▼
   Animal located & rescued
             │
             ▼
   Shelter (admission, kennel, profile)
             │
             ▼
   Veterinarian (exams, treatment, clearance)
             │
             ▼
   Recovery (foster or shelter care)
             │
             ▼
   Adoption (six-phase vetting)
             │
             ▼
   Post-Adoption (30 / 90 / 180 day follow-ups)
             │
             ▼
         Completed
```

In plain terms, the system works like this:

1. **Intake** — A member of the public (or a field staff member) submits a rescue report through the public portal. The system creates a tracked rescue case with a unique tracking key and feeds it into the internal dispatch queue.
2. **Field** — A Rescue Coordinator verifies the incident and dispatches Rescue Agents and a vehicle from the Dispatch Control Board. The agent locates and secures the animal, then transports it to a shelter.
3. **Shelter** — The Shelter Manager admits the animal, assigns a kennel, and the system automatically creates a **Dog Master File** — the 360° single-source-of-truth record for the animal.
4. **Medical** — The Veterinarian performs intake exams, treatments, surgeries, and vaccinations, and finally issues a **veterinary clearance**, the authorization that makes the dog adoptable.
5. **Placement** — The Adoption Coordinator publishes the cleared dog to the adoption directory, runs applicants through a six-phase vetting pipeline, and completes the adoption. Post-adoption follow-ups are scheduled at 30, 90, and 180 days.

Two important system-wide rules apply at all times:

- **Structural safety over process discipline.** A dog can never occupy two kennels, can never be allocated to two adoptions, and can never be marked adoptable without veterinary clearance. These rules are enforced by the system itself, not by staff diligence.
- **Offline is a first-class state.** Field agents work in low-connectivity environments; every field action is captured locally and synchronises losslessly when connectivity returns. Every sensitive action is written to an immutable audit trail.

---

# 3. Module Workflows

Each section below follows the same structure: **Purpose**, **Trigger Event**, **Workflow** (numbered steps with every decision point and role hand-off), and **Final Outcome**.

---

# 3.1 Authentication & Access Control

## Purpose

The Authentication & Access Control module secures every surface of the platform. It authenticates users, issues short-lived sessions, and enforces exactly what each user is allowed to see and do. It combines **RBAC** (role-based access control — decides *which role* a user holds) with **PBAC** (permission-based access control — decides *which exact capability* the role is allowed, for example `rescue.dispatch.write`). Permissions are scoped by **branch**, so a staff member assigned to one region can only ever see that region's data. All authentication and sensitive actions are written to an immutable audit trail.

## Trigger Event

A user attempts to sign in to any surface of the platform (public website, admin portal, or mobile app) with their email address and password.

## Workflow

1. User submits email and password on the login screen.

2. System verifies credentials against the stored hash (Argon2id).

3. Decision:
   - **Invalid credentials** → access denied, error shown to user.
   - **Valid credentials** → continue.

4. System checks whether the account is an administrative role.

5. Decision:
   - **Administrative account** → system requires TOTP-based MFA:
     1. User enters the time-based one-time code from their authenticator app.
     2. System verifies the code.
     3. **Invalid code** → access denied; process ends.
     4. **Valid code** → continue.
   - **Non-administrative account** → continue without MFA.

6. System issues a **15-minute JWT access token** and an **opaque refresh token**. The refresh token is stored hashed in the database and rotates on every use.

7. User is signed in and granted the role-based session. Multi-device sessions are supported; users can view and revoke their active sessions.

8. Throughout the session, every API request is evaluated server-side:
   - The caller's roles and branch scope are resolved from the auth context.
   - The fine-grained permission required by the endpoint is checked.
   - **Missing permission** → 403, action blocked.
   - **Sensitive PII** (reporter phone, donor address) is masked unless the caller holds an unmask permission.

9. When the access token expires (15 minutes), the client transparently calls the refresh endpoint:
   - The system rotates the refresh token (old token revoked, new token issued).
   - **Refresh token invalid/expired/revoked** → session ends, user must sign in again.
   - **Valid** → new access token issued, session continues.

10. User signs out → system revokes the server-side session, and clears the client session (web uses a secure HttpOnly cookie; mobile uses secure storage).

11. All authentication and sensitive actions are appended to the immutable audit log with the actor and timestamp.

### Final Outcome

A user holds a valid, permission-checked, branch-scoped session, and every sign-in, MFA verification, token rotation, and sign-out is recorded in the audit trail.

---

# 3.2 Emergency Rescue Reporting

## Purpose

The Emergency Rescue Reporting module is the entry point of the core value stream. It lets any citizen (or field staff member) submit a rescue incident report quickly and easily, and it turns that report into a tracked **rescue case** that appears on the internal dispatch queue. The module is designed so that speed saves lives: the reporting path is one of the shortest and clearest flows in the product.

## Trigger Event

A citizen finds an injured, sick, or stranded stray dog and wants help, OR a field staff member encounters an animal in distress and starts an incident report from the field.

## Workflow

1. Citizen opens the rescue reporting wizard on the public portal (web or mobile).

2. System auto-saves each step of the reporting wizard to prevent data loss if the session is interrupted.

3. Reporter provides **incident geolocation** — street address, landmark, and GPS coordinates.

4. Reporter provides **animal details** — estimated number of animals, physical condition category, and behavioral indicators.

5. Reporter attaches **media evidence** — up to 5 photos or a short video (combined size ≤ 50 MB), automatically time-stamped by the system.

6. Reporter decides on identity:
   - **Anonymous reporting** → reporter identity is not captured (optional contact details may still be supplied).
   - **Identified reporting** → reporter provides name, phone, and email (with alternate phone and other contact fields optional).

7. Reporter submits the report.

8. Decision:
   - **Draft / incomplete** → system preserves the auto-saved draft and resumes on return.
   - **Submitted** → system creates the rescue case.

9. System assigns a **unique tracking key** to the case (for example `RES-20260727-889`) and sets its state to **REPORTED**.

10. The case appears instantly on the internal Dispatch Control Board queue for the responsible Rescue Coordinator — no re-keying required.

11. Reporter is shown the tracking key and can track the status of the case as it advances through the lifecycle.

### Final Outcome

A verified, trackable rescue case is created and queued for a Rescue Coordinator to review. The reporter holds a tracking key and a live status view. → **Workflow transferred to Rescue Coordinator** (see Rescue Dispatch).

---

# 3.3 Rescue Dispatch & Field Operations

## Purpose

The Rescue Dispatch module converts a *verified* report into a *mobilized* field operation. The Rescue Coordinator uses a real-time **Dispatch Control Board** to review verified cases, review nearby on-duty agents and vehicles, and assign resources. Field agents execute the rescue from an offline-capable mobile interface. This module is the operational heart of the platform and manages the rescue case state machine.

## Trigger Event

A rescue case has been verified by the Rescue Coordinator (or an existing case needs additional dispatch/escalation during field operations).

## Workflow

1. Rescue Coordinator reviews unassigned **verified** cases on the Dispatch Control Board, together with location and severity.

2. Coordinator reviews nearby **on-duty agents** and **vehicles** available for assignment.

3. Coordinator assigns one or more Rescue Agents, a vehicle, and capture equipment to the case.

4. System links the resources to the case, changes its state to **DISPATCHED**, and notifies the assigned agents via push notification.

5. Agent accepts the dispatch on the mobile app and launches **GPS navigation** to the incident location. (Offline operation is supported throughout: the agent can accept the dispatch, capture the assessment, and record outcomes without connectivity; changes queue locally and synchronise automatically when the network returns.)

6. Agent uses **one-touch reporter contact** to call or message the reporter for details.

7. Agent arrives on site and confirms **visual contact** with the animal → system records **LOCATED**.

8. Agent attempts to secure the animal. Decision:

   - **Success — animal secured** → agent records **RESCUED** (animal secured in the vehicle).
   - **Failure** → agent records a standardized failure outcome code, for example:
     - Animal fled
     - Area inaccessible
     - False report
     - (Other standardized failure reasons)
     - The case moves to **REJECTED** with the outcome rationale. *(Workflow ends for this case.)*

9. **Escalation (available at any point in the field flow):** the agent or coordinator can escalate to:
   - **Backup personnel** (additional agents)
   - **Veterinary transport** (a vet attends the scene or the animal is routed to medical care)
   - **Law enforcement** (if the situation requires it)

10. On success, the agent transports the animal to the designated shelter facility.

11. The Shelter Manager receives the animal at the facility.

12. System changes the case state to **ADMITTED** and automatically creates the animal's **Dog Master File**.

### Final Outcome

The animal is secured and admitted into a shelter, the rescue case is closed as ADMITTED, and a Dog Master File is created. → **Workflow transferred to Shelter Manager** (Shelter Management) and **Veterinarian** (Medical & Veterinary).

---

# 3.4 Dog Master Profile

## Purpose

The Dog Master File is the **360° single-source-of-truth record** for an admitted animal. It holds everything known about a dog — identity, photos, microchip, physical and behavioral attributes — and presents an **append-only, integrated timeline** of every event in the animal's life at PawGuard. It links the dog to its originating rescue case, its kennel, and its medical records. This is the record that "never loses an animal in the system": every trace has an immutable history.

## Trigger Event

An animal is admitted into a shelter facility (rescued from the field or transferred in). The Dog Master File is created automatically upon shelter admission.

## Workflow

1. Shelter Manager admits the animal at the facility.

2. System **automatically creates** the Dog Master File and links it to the originating **rescue case** and the assigned **kennel**.

3. Shelter staff populate the master file:
   - **Identity** — name, breed, gender, estimated age, colour, weight.
   - **Microchip** — microchip ID when present.
   - **Physical attributes** — distinguishing features.
   - **Behavioral attributes** — temperament and behavioural notes.
   - **Media** — photos and video of the animal.

4. The system maintains an **append-only integrated timeline** — every subsequent event (medical exam, treatment, vaccination, kennel transfer, foster placement, adoption progress) is appended to the dog's timeline in order. No event is ever deleted or overwritten.

5. Medical events are linked to the dog's medical records as the Veterinarian records them.

6. The system supports **QR tags**:
   - A QR tag is generated for the dog.
   - Scanning the QR tag resolves directly to the Dog Master File (field staff and admins can pull up the record instantly).

7. Any staff member with the appropriate permission views the master file; edits follow role-based permission rules (for example, medical writes are restricted to veterinarian roles).

### Final Outcome

Every animal admitted to PawGuard has a complete, immutable, traceable Dog Master File that serves as the reference for all care, placement, and adoption decisions throughout its stay.

---

# 3.5 Shelter & Capacity Management

## Purpose

The Shelter Management module models the physical estate of PawGuard as a hierarchy — **Branch → Facility → Section → Kennel** — with capacities at every level. It manages kennel allocation, real-time occupancy, sanitation state, and inter-facility transfers. Its most important guarantee is structural: the system prevents assigning more than one dog to a kennel, making **zero over-capacity** impossible by design.

## Trigger Event

An animal arrives at a facility and needs a kennel, or a facility needs to move an animal between kennels/facilities, or a kennel needs cleaning.

## Workflow

1. **Admission & allocation**
   1. Animal arrives at the facility (from rescue field operations or an incoming transfer).
   2. Shelter Manager views the real-time facility map showing sections, kennels, and occupancy.
   3. Shelter Manager selects an available kennel in an appropriate section.
   4. System checks the kennel assignment:
      - **Kennel already occupied** → assignment blocked (one dog per kennel, enforced by the system).
      - **Section over capacity** → the system flags the over-capacity condition and blocks the assignment.
      - **Available** → assignment succeeds.
   5. Dog is assigned to the kennel; the Dog Master File records the kennel link.
   6. System updates the real-time occupancy figures for the section, facility, and branch.

2. **Ongoing occupancy monitoring**
   1. Dashboards display real-time occupancy across the branch/facility/section hierarchy.
   2. System flags any section at or over capacity so staff can take action.
   3. Shelter Manager tracks **kennel sanitation state** (for example, cleaning due, in progress, or clean) and records sanitation activity.

3. **Inter-facility transfer** (when an animal must move to another facility):
   1. Shelter Manager (or a coordinator) raises a **transfer request** for the dog.
   2. The sending facility confirms the transfer (sender confirm).
   3. System marks the dog **in-transit**; the dog's master file timeline records the transfer event.
   4. The receiving facility confirms receipt (receiver confirm).
   5. System reassigns the dog to a new kennel at the receiving facility and updates occupancy at both facilities.

### Final Outcome

Every animal is safely housed in exactly one kennel within capacity, occupancy is always visible in real time, sanitation is tracked, and transfers are completed only after send/receive confirmation. → **Workflow transferred to Veterinarian** (Medical & Veterinary) upon admission.

---

# 3.6 Medical & Veterinary

## Purpose

The Medical & Veterinary module records the complete clinical care of every animal — intake exams, treatments, surgeries, vaccinations, and prescriptions — and controls the **adoptability gate**. No dog can be marked adoptable without a **veterinary clearance**. This enforces the acceptance criterion of **100% medical compliance**: no dog is adoptable without veterinary clearance. Medical writes are restricted to veterinarian roles.

## Trigger Event

An animal is admitted to the shelter (or transferred between facilities) and requires clinical assessment and care.

## Workflow

1. **Intake exam** — the Veterinarian performs the intake physical examination on the newly admitted dog and records findings in the medical record.

2. **Treatment & surgery** — the Veterinarian records treatments and any surgeries as they are performed; each entry is appended to the dog's medical record and timeline.

3. **Vaccination schedule** — the Veterinarian records vaccinations and their due dates.

4. System schedules reminders:
   - Vaccination due dates generate reminders to the care team.
   - APScheduler-driven reminders are delivered via the notification module (push, email, SMS, in-app).

5. **Continuing care** — any veterinarian-authorized follow-up care (re-examinations, medication, prescriptions) is recorded by the vet and appended to the record.

6. **Adoptability decision:**
   1. The Veterinarian assesses the dog's health and completes the clinical record.
   2. The Veterinarian issues (or declines) a **veterinary clearance**:
      - **Not cleared** → dog remains in care; the adoptability gate stays closed; further treatment is scheduled.
      - **Cleared** → the system records the clearance (vet-only write permission) and the dog becomes eligible to be marked **adoptable**.
   3. System updates the Dog Master File; the clearance event appears on the dog's timeline.

### Final Outcome

The dog has a complete medical record, is up to date on its vaccination schedule, and holds a veterinary clearance that unlocks the adoptability gate. → **Workflow transferred to Adoption Coordinator** (Adoption Management) so the dog can be published.

---

# 3.7 Adoption Management

## Purpose

The Adoption Management module runs the controlled six-phase vetting pipeline that qualifies adopters. It publishes **only vet-cleared dogs** to the public adoption directory, guides applications through six phases, and enforces **structural exclusivity**: once an application for a dog is approved at the home-inspection phase, that dog's profile **locks** and no other application can proceed. This guarantees the zero double-allocation acceptance criterion — no dog can be approved for two adoptions concurrently.

## Trigger Event

A dog receives veterinary clearance, OR an interested member of the public submits an adoption application for a published dog.

## Workflow

1. **Publication**
   1. Dog receives veterinary clearance (see Medical & Veterinary).
   2. System marks the dog **adoptable** and publishes its profile to the public adoption directory (searchable, shareable, and indexable).
   3. Public users browse the directory and view dog profiles.

2. **Application submission**
   1. An applicant submits an adoption application for a specific dog.
   2. Decision:
      - **Dog already locked** (another application passed Phase 3 approval) → the application cannot proceed; applicant is informed.
      - **Dog available** → application is accepted into the vetting pipeline.

3. **Phase 1 — Document & identity verification**
   1. Applicant submits identity and residence proof.
   2. Adoption Coordinator verifies the documents.
   3. Gate: valid ID and residence proof required to continue.
   4. **Fail** → application rejected; applicant informed.
   5. **Pass** → proceed to Phase 2.

4. **Phase 2 — Interview & background audit**
   1. Adoption Coordinator conducts a structured interview.
   2. Coordinator scores the interview and audits the applicant's background.
   3. Gate: passing interview score required to continue.
   4. **Fail** → application rejected.
   5. **Pass** → proceed to Phase 3.

5. **Phase 3 — Home inspection (physical or virtual)**
   1. Coordinator schedules and conducts the home inspection.
   2. Decision:
      - **Inspection approved** → **Exclusivity Engine LOCKS the dog's profile.** No other application can proceed for this dog.
      - **Inspection rejected** → application rejected; dog remains available.
   3. On approval, proceed to Phase 4.

6. **Phase 4 — Approval & digital lease signing**
   1. Coordinator approves the adoption.
   2. Applicant signs the **digital adoption lease**.
   3. Adoption fee receipt is captured.
   4. Gate: signed lease + fee receipt required.
   5. On completion, proceed to Phase 5.

7. **Phase 5 — Handover & certificate issuance**
   1. In-person handover of the dog to the adopter.
   2. System issues the **adoption certificate**.
   3. Dog's status updates to **adopted**; the Dog Master File timeline records the placement.
   4. Proceed to Phase 6.

8. **Phase 6 — Post-adoption audits**
   1. System schedules follow-ups at **30, 90, and 180 days** after handover.
   2. Adoption Coordinator collects proof uploads at each follow-up.
   3. Decision:
      - **Follow-ups complete with proof collected** → adoption is closed as successful.
      - **Issues surfaced** → coordinator intervenes as appropriate.

9. **Foster-to-adopt conversion** (when a fostered dog is adopted by its foster family): the system reuses the existing foster data, but a full digital lease is still generated and the same exclusivity rules apply.

### Final Outcome

A single adopter is matched to a single dog through a fully documented six-phase pipeline; the dog is locked from double-allocation, legally handed over with a signed lease and certificate, and followed up at 30/90/180 days.

---

# 3.8 Foster Management

## Purpose

The Foster Management module places dogs that benefit from a home environment (or those needing space outside the shelter) into registered foster homes. It registers foster homes with their capacity and preferences, matches and places dogs with suitable homes, and keeps a daily care record through foster-family logs. It also supports **foster-to-adopt** conversion that reuses existing data while still producing the legal lease.

## Trigger Event

A dog needs a foster home (due to medical recovery, space constraints, or special needs), or a potential foster family registers an interest in fostering.

## Workflow

1. **Foster home registration**
   1. A potential foster family registers as a foster home.
   2. Foster Coordinator records the home's **capacity** and **preferences** (types of dogs, experience, environment).
   3. System records the foster home profile.

2. **Matching & placement**
   1. Foster Coordinator reviews dogs needing foster care against registered homes.
   2. Coordinator matches a dog with a suitable approved home.
   3. **Placement approved** → the dog is placed with the foster family:
      - Dog's status updates to **fostered**.
      - Dog Master File records the foster placement and home.
      - **Supply dispatch** — the coordinator dispatches necessary supplies/food/equipment to the foster home.

3. **Daily care logging**
   1. Each day (or as required), the foster family submits a **daily care log** with notes and media (photos/video).
   2. Foster Coordinator monitors the logs.
   3. **Concerns in a log** → coordinator raises it with the family or arranges veterinary review.
   4. **Healthy progress** → care continues.

4. **Placement outcome — decision:**
   - **Return to shelter** → the dog is returned; the foster placement closes; the dog is reassigned a kennel (see Shelter & Capacity Management).
   - **Foster-to-adopt** → the family wishes to adopt:
     1. System reuses the existing foster data for the application.
     2. The adoption pipeline still runs (vetting phases apply).
     3. A full **digital adoption lease** is generated.
     4. On completion, the dog becomes **adopted** (see Adoption Management).

### Final Outcome

The dog receives continuous, documented home-based care in a matched foster home, with daily logs and media; the placement ends in either a return to shelter or a foster-to-adopt conversion.

---

# 3.9 Lost & Found

## Purpose

The Lost & Found module lets citizens post lost pets or found animals, and uses an automated **matching engine** to reconnect them. The engine cross-matches posts on **proximity, breed, colour, and timing** and surfaces high-confidence matches for staff verification. Contact details are released only after ownership verification, protecting the animal and the people involved.

## Trigger Event

A pet owner's dog has gone missing, OR a citizen finds a stray or lost-looking dog and wants to help reunite it.

## Workflow

1. **Post creation**
   1. User (lost) submits a **lost pet post** with pet details, photos, and location.
   2. User (found) submits a **found animal post** with observed breed, colour, location, and photos.
   3. Both post types are stored with status **active**.

2. **Automated matching**
   1. The matching engine evaluates posts on the matching factors: proximity radius, breed attributes, primary colour, and temporal alignment.
   2. Decision:
      - **High correlation (≥ threshold)** → the engine triggers a notification to staff (admin notification) for verification.
      - **Lower scores** → the posts stay pooled for continued matching and manual search.

3. **Staff verification**
   1. Staff review the high-confidence match (compare lost and found posts).
   2. Decision:
      - **Not a true match** → staff close the match as invalid; the posts remain active and keep matching.
      - **Potential match** → proceed to claim/ownership verification.

4. **Ownership verification**
   1. The claiming party must provide proof of ownership, for example:
      - Microchip registration, or
      - Vet bills, or
      - Photo proof.
   2. Decision:
      - **Verification fails** → contact details are **not** released; the case is closed.
      - **Verification passes** → contact details are released to both parties.

5. **Reunion**
   1. The parties coordinate the reunion (or a PawGuard staff member facilitates it).
   2. The post(s) are marked **resolved** and the outcome is recorded.

6. Posts older than a defined validity window are marked **expired** by the system.

### Final Outcome

The lost animal is reunited with its verified owner (or the found animal is matched to an appropriate owner or handled according to policy), with posts resolved and the outcome recorded in the system.

---

# 3.10 Volunteer Management

## Purpose

The Volunteer Management module coordinates the volunteer workforce. Volunteer Coordinators post shifts with roles and capacity, volunteers self-register within those capacity limits, and attendance is recorded through check-in and check-out, with certified volunteer hours as the final output.

## Trigger Event

A volunteer coordinator needs staffing for an upcoming shift or activity, OR a volunteer wants to sign up for volunteering and register for a shift.

## Workflow

1. **Volunteer onboarding**
   1. A prospective volunteer signs up through the public portal.
   2. Volunteer Coordinator reviews and onboards the volunteer (records skills, availability, emergency contact, and any relevant details).
   3. System records the volunteer profile.

2. **Shift posting**
   1. Volunteer Coordinator posts a **shift** with a defined role and **capacity limit**.
   2. The shift appears in the volunteer-facing schedule.

3. **Self-registration**
   1. Volunteers browse available shifts and self-register.
   2. System checks capacity:
      - **Shift full** → registration blocked; volunteer can choose another shift.
      - **Capacity available** → volunteer is registered to the shift.

4. **Attendance — check-in**
   1. On the shift day, the volunteer checks in (via mobile app or staff check-in).
   2. System records the check-in time.

5. **Attendance — check-out**
   1. At the end of the shift, the volunteer checks out.
   2. System records the check-out time and computes hours worked.

6. **Hours certification**
   1. Volunteer Coordinator reviews and certifies the recorded hours.
   2. The certified hours become part of the volunteer's record (usable for certificates and future scheduling).

### Final Outcome

Volunteers are onboarded, shifts are filled within capacity, attendance is tracked with check-in/check-out, and volunteer hours are certified and recorded.

---

# 3.11 Donations & Finance

## Purpose

The Donations & Finance module handles the money side of the organisation: donations (one-time and recurring), dog-specific sponsorships, expenses, and reporting. It generates and emails **tax receipts automatically**, records expenses with categories and cost allocation to branch/case, and provides financial summaries and exportable reports. The goal is **full donation-to-expense auditability** — every rupee is traceable from donor to expenditure.

## Trigger Event

A donor decides to contribute (one-time, recurring, or dog-specific sponsorship), OR a staff member (Finance User) records an expense, OR management needs a financial summary.

## Workflow

1. **Donation / sponsorship — donor side**
   1. Donor selects an amount and a target:
      - One-time donation, or
      - Recurring donation, or
      - Dog-specific sponsorship (funding a specific dog's care).
   2. Donor chooses the payment method; payment is processed through the payment gateway (native payment processing is out of scope — the platform uses a gateway).
   3. **Payment fails / abandoned** → donation is recorded as failed/pending; donor can retry.
   4. **Payment succeeds** → the system records the donation and marks it successful.

2. **Receipt generation**
   1. System generates the **tax receipt** for the completed donation.
   2. System emails the receipt to the donor automatically.
   3. Donor can view their donation history and receipts in their account and see their **impact** (e.g. via sponsorship progress updates).

3. **Recurring progress updates**
   1. For recurring donations and sponsorships, the donor receives progress updates on the funded dog's care.

4. **Expense recording — staff side**
   1. Finance User records an expense with its **category**.
   2. Finance User allocates the expense cost to a **branch and/or case** (dog/rescue case).
   3. System records the expense against the appropriate cost allocation.

5. **Reporting & audit**
   1. Finance User views financial summaries (donations vs. expenses).
   2. Reports are **exportable** for auditing and grant reporting.

### Final Outcome

Donations and sponsorships are captured, receipts are generated and emailed automatically, expenses are recorded with full cost allocation, and every transaction is traceable in exportable financial reports.

---

# 3.12 Inventory Management

## Purpose

The Inventory Management module tracks stock across the organisation — quantities, reorder levels, and expiry dates — and logs every stock movement (arrival, transfer, and consumption). It alerts staff on low stock and imminent expiry, and supports requisitioning so that supplies are available when field and shelter operations need them.

## Trigger Event

Stock arrives at a facility, a supply is consumed during operations (care, rescue, shelter), a stock item drops below its reorder level, or an item approaches its expiry date.

## Workflow

1. **Stock arrival**
   1. Inventory Manager (or receiving staff) records the arrival of stock at a facility.
   2. System logs the movement as an **arrival** and updates the on-hand quantity.
   3. Stock items are tracked with quantity, reorder level, and expiry date.

2. **Consumption / use**
   1. Staff consume supplies during operations (e.g. food, medicine, equipment).
   2. System logs the movement as **consumption** and decrements the quantity.

3. **Transfers**
   1. Stock is moved between facilities.
   2. System logs the movement as a **transfer** and adjusts quantities at both the sending and receiving facilities.

4. **Alerts**
   1. System continuously evaluates stock levels:
      - **Below reorder level** → system raises a **low stock alert**.
      - **Imminent expiry** → system raises an **expiry alert**.
   2. Alerts are delivered via the notification module to the responsible staff.

5. **Requisition**
   1. When stock is low, staff create a **requisition** to replenish stock (via vendor or internal transfer).
   2. Inventory Manager processes the requisition; on receipt the new stock re-enters step 1 (arrival).

### Final Outcome

Stock levels are always accurate, movements are fully logged, low-stock and expiring items are flagged automatically, and requisitions keep operations supplied.

---

# 3.13 Vehicle Management (Fleet)

## Purpose

Vehicle Management is part of the rescue and dispatch domain. The system maintains the organisation's **fleet** (vehicles), tracks their availability, and links one or more vehicles to rescue dispatches so that field agents can reach incidents reliably. Vehicle state is visible on the Dispatch Control Board alongside the agents, keeping dispatch decisions informed by real fleet status.

## Trigger Event

A vehicle is added to the fleet, OR a Rescue Coordinator needs to assign a vehicle to a dispatch, OR a field operation involving a vehicle completes.

## Workflow

1. **Fleet registration**
   1. The Rescue Centre Administrator (or authorised staff) registers a vehicle in the fleet with its identity and capabilities (type of vehicle, capacity for transport/capture equipment).
   2. System records the vehicle and its availability status.

2. **Availability on the Dispatch Control Board**
   1. The Dispatch Control Board shows **nearby on-duty vehicles** alongside on-duty agents.
   2. Coordinator reviews vehicle availability when planning a dispatch.

3. **Dispatch assignment**
   1. Coordinator assigns a vehicle (and one or more agents, plus capture equipment) to a verified case.
   2. System links the vehicle to the case, marks it as dispatched, and changes the case state to **DISPATCHED**.
   3. Agents are notified via push; GPS navigation is provided to the incident location.

4. **Field use**
   1. The assigned vehicle is used to reach the location, secure the animal, and transport it to the shelter facility.
   2. During transport, the vehicle's status stays linked to the active dispatch (visible on the control board).

5. **Completion & return**
   1. On ADMITTED (animal received at shelter) or REJECTED (outcome logged), the dispatch closes.
   2. System marks the vehicle as **available** again for future dispatches.
   3. The vehicle's usage is recorded against the case for reporting.

### Final Outcome

The fleet is registered and visible on the control board; vehicles are assigned, tracked, and returned to availability after each dispatch, keeping field operations supplied with transport.

---

# 3.14 Notifications & Complaints

## Purpose

The Notifications module delivers system communications across **push, email, SMS, and in-app** channels (FCM, SES/SNS, etc.), and operates the complaints workflow. Complaints raised by users (public or internal) are routed to the responsible staff member, tracked against a **service-level agreement (SLA)**, escalated if the SLA is breached, and closed with a satisfaction survey.

## Trigger Event

A user raises a complaint or grievance, OR a system/operational event needs to notify someone (dispatch assignment, adoption approval, vaccination reminder, low-stock alert, SLA warning).

## Workflow

1. **Complaint raised**
   1. A user (public citizen or staff member) raises a complaint through the portal or app.
   2. System records the complaint with its details, category, and priority.

2. **Routing**
   1. System routes the complaint to the **responsible staff** (the appropriate admin/coordinator for the category).
   2. The assignee is notified via the notification channels.

3. **SLA tracking**
   1. System starts the **SLA countdown** for the complaint (resolution time as defined for its priority).
   2. **SLA approaching / breached** → system escalates the complaint automatically (e.g. to a higher-level administrator or Rescue Centre Administrator) and sends escalation notifications.

4. **Resolution**
   1. The responsible staff member investigates and resolves the complaint.
   2. The **resolution is logged** against the complaint with the outcome and rationale.

5. **Satisfaction survey**
   1. The complainant is invited to complete a **satisfaction survey**.
   2. Survey responses are recorded against the complaint for quality reporting.

6. **Notification generation (system events)** — independently of complaints, the notification module fires for operational events (e.g. case state changes to the dispatch board, adoption approvals, vaccination due-date reminders, inventory expiry/reorder alerts, SLA warnings) through push, email, SMS, and in-app channels, with real-time delivery via WebSocket where needed.

### Final Outcome

Complaints are routed, tracked against SLAs, escalated on breach, resolved with a logged outcome, and closed with a satisfaction survey; all operational events reach the right people through the right channels.

---

# 3.15 Reporting & Analytics

## Purpose

The Reporting & Analytics module turns operational data into decisions. It provides **role-specific dashboards** with live operational metrics, reports on the core areas the organisation manages — rescues, capacity, adoptions, medical compliance, and finance — and supports **data export** for auditing and grant reporting.

## Trigger Event

A staff member opens a dashboard, management requests a report on operational performance, or an auditor/grantor requires an export of organisational data.

## Workflow

1. **Dashboard view**
   1. Staff member signs in; the system presents the **role-specific dashboard** relevant to their role (e.g. Dispatch Control Board for coordinators, shelter occupancy for shelter managers, financial summaries for finance users, executive dashboards for admins).
   2. Dashboards display **live operational metrics** (pulled from the operational modules — rescue cases, capacity, adoptions, medical compliance, finance).

2. **Drill-down**
   1. User selects a metric to view its detail (e.g. rescue load, section occupancy, adoption pipeline status, medical compliance rate, donation vs. expense summary).

3. **Report generation**
   1. User selects a report scope (rescue, capacity, adoptions, medical compliance, finance, complaints).
   2. System compiles the report from the live data.

4. **Export**
   1. User exports the report in the required format (data export supported for auditing and grant reporting).
   2. The export is generated (background PDF/document generation) and delivered.

5. **Monitoring & alerts** — dashboards surface operational warnings (over-capacity sections, SLA breaches, inventory alerts) in real time.

### Final Outcome

Every role sees live, relevant metrics on its own dashboard; operational reports are produced and exported for auditing and grant reporting; and operational exceptions are visible in real time.

---

# 4. Role-Based Workflows

The system enforces **fifteen roles**, each with defined capabilities and operational boundaries (branch scoping where applicable). This section describes each role's responsibilities, what triggers its activity, and the workflow it performs, day to day.

---

# 4.1 Super Administrator

## Responsibilities

The Super Administrator holds global authority over the entire platform: global configuration, all branches, and role & permission management. They do not run field operations; they govern the system itself, create and scope all other roles, and audit activity across every branch. Administrative actions require TOTP-based MFA.

## Trigger

The platform is being provisioned, a branch or role needs to be created/configured, a permission change is required, or an audit is requested.

## Workflow

1. Sign in with credentials and complete TOTP MFA (required for all administrative roles).
2. Create or configure **branches** and their facilities (Branch → Facility → Section → Kennel).
3. Create and manage **roles and permissions** for the organisation.
4. Assign roles to users with **branch scoping** (which regions/locations each user can operate in).
5. Monitor global operational dashboards and audit reports.
6. Respond to escalations (e.g. SLA-breach escalations, cross-branch issues) that reach the top level.
7. Review the immutable audit trail for sensitive actions.

### Final Responsibility

The platform remains correctly configured, access is least-privilege and branch-scoped, and every role has exactly the permissions required to do its job.

---

# 4.2 Rescue Centre Administrator

## Responsibilities

The Rescue Centre Administrator has full operational control within an **assigned branch** (one region). They manage that branch's facilities, staff, and operations end to end — from rescue intake through to placement — and act as the escalation point for their branch.

## Trigger

A branch is being set up, branch-level staff need to be managed, an operation needs supervision, or an escalation within the branch is raised.

## Workflow

1. Sign in and complete TOTP MFA (administrative role).
2. Manage branch facilities, kennels, and capacity configuration.
3. Manage branch staff accounts and role assignments.
4. Oversee the rescue, shelter, medical, adoption, and support operations for the branch.
5. Receive and act on escalations (complaints SLA breaches, transfer requests, cross-team issues).
6. Monitor branch dashboards and resolve over-capacity or resource issues.
7. Approve or supervise key branch-level decisions (e.g. major transfers, facility changes).

### Final Responsibility

The assigned branch runs smoothly — correctly configured, properly staffed, within capacity, and with all operations visible and controlled.

---

# 4.3 Rescue Coordinator

## Responsibilities

The Rescue Coordinator is the operator who turns verified reports into field operations. They verify incoming rescue reports, dispatch agents and vehicles, monitor field operations on the Dispatch Control Board, and handle escalation decisions. They are the gatekeeper between the public report and the field team.

## Trigger

A new rescue report arrives in the dispatch queue, a verified case needs dispatch, or an active field operation requires monitoring or escalation.

## Workflow

1. Review new reports on the Dispatch Control Board (location, severity, reporter details).
2. **Verify** each report:
   - **Invalid / duplicate / unlocatable** → reject the case with a mandatory rationale → case becomes REJECTED. *(Case ends.)*
   - **Valid** → case becomes VERIFIED.
3. Review nearby on-duty agents and available vehicles.
4. Assign one or more agents, a vehicle, and capture equipment → case becomes DISPATCHED; agents notified via push.
5. Monitor the field operation in real time (agent progress via WebSocket updates).
6. Handle escalations when requested:
   - Backup personnel
   - Veterinary transport
   - Law enforcement
7. Review outcome:
   - **Animal rescued & admitted** → case closes as ADMITTED.
   - **Standardized failure** (animal fled, area inaccessible, false report) → case becomes REJECTED with the outcome code.

### Final Responsibility

Every verified report is dispatched to capable field resources and monitored to a defined outcome (rescued/admitted or rejected with rationale).

---

# 4.4 Rescue Agent (Field)

## Responsibilities

The Rescue Agent performs the field execution of a dispatch: locating the animal, securing it, recording the outcome, and transporting it to a shelter. Agents work outdoors with unreliable connectivity, so the field app is **offline-first** — every action is captured locally and synchronises when connectivity returns. Zero lost field data is the success criterion.

## Trigger

A dispatch is assigned to the agent (push notification received) while on duty.

## Workflow

1. Accept the dispatch on the mobile app (works offline).
2. Launch GPS navigation to the incident location.
3. Contact the reporter with one-touch call/message for details.
4. Arrive on site and confirm visual contact → record **LOCATED**.
5. Secure the animal:
   - **Success** → record **RESCUED** (animal secured in vehicle).
   - **Failure** → record a standardized outcome code (animal fled, area inaccessible, false report) → case becomes REJECTED with rationale. *(Workflow ends.)*
6. Escalate if needed (backup, veterinary transport, law enforcement).
7. Transport the animal to the designated shelter facility.
8. Hand over the animal to the Shelter Manager → case becomes **ADMITTED**.
9. If offline during any step, the app queues the updates locally and **synchronises automatically** on reconnect (idempotent sync — nothing is lost or duplicated).

### Final Responsibility

Every assigned dispatch is executed to a defined outcome, with the animal secured and transported to the shelter and field data synchronised losslessly.

---

# 4.5 Veterinarian

## Responsibilities

The Veterinarian manages clinical care across the animals in care: intake exams, treatments, surgeries, vaccinations, and prescriptions. They are the **gate** for adoptability — medical writes are restricted to veterinarian roles, and no dog can be marked adoptable without veterinary clearance. Accurate records and no premature adoptions are the success criteria.

## Trigger

An animal is newly admitted and needs an intake exam, or a dog requires treatment, vaccination, follow-up care, or an adoptability decision.

## Workflow

1. Review the newly admitted dog's Dog Master File and medical needs.
2. Perform the **intake exam** and record findings.
3. Administer and record **treatments, surgeries, and prescriptions** as needed.
4. Record **vaccinations** and due dates; the system schedules reminders for upcoming doses.
5. Monitor vaccination due-date reminders and schedule catch-up doses.
6. Decide adoptability:
   - **Not cleared** → dog remains in care; schedule further treatment; gate stays closed.
   - **Cleared** → issue veterinary **clearance** (vet-only write) → dog becomes eligible to be marked adoptable.
7. Record all events on the dog's medical record and timeline (append-only).

### Final Responsibility

Every dog's medical record is complete and current, and no dog reaches the adoption directory without a valid veterinary clearance (100% medical compliance).

---

# 4.6 Shelter Manager

## Responsibilities

The Shelter Manager is responsible for the facility: kennel allocation, capacity, transfers, and sanitation. They admit animals arriving from the field, assign them to kennels within capacity, monitor occupancy and over-capacity flags, manage the sanitation state of kennels, and execute inter-facility transfers with send/receive confirmation.

## Trigger

An animal arrives at the facility for admission, a kennel assignment is needed, a kennel requires cleaning, an occupancy concern is flagged, or a transfer is requested.

## Workflow

1. **Admit** an incoming animal (from rescue field operations or an inbound transfer).
2. View the facility map and check kennel availability (system prevents one-dog-per-kennel violations).
3. Assign a kennel in an appropriate section (system blocks over-capacity assignments).
4. Confirm the system has created the **Dog Master File** linked to the kennel and rescue case.
5. Monitor **real-time occupancy**; act on over-capacity flags (e.g. initiate transfers or placements).
6. Track and record **kennel sanitation** state.
7. Execute **inter-facility transfers**:
   - Raise/request transfer → sender confirm → in-transit → receiver confirm → kennel reassigned.

### Final Responsibility

The facility operates within capacity, every animal has exactly one kennel, sanitation is tracked, and transfers are completed with confirmation at both ends.

---

# 4.7 Adoption Coordinator

## Responsibilities

The Adoption Coordinator runs the **six-phase adoption vetting pipeline** for every application: documents and identity, interview and background audit, home inspection, approval and digital lease, handover and certificate, and post-adoption follow-ups (30/90/180 days). They are the operators of the **exclusivity engine** — the dog's profile locks at home-inspection approval, guaranteeing one adoption per dog.

## Trigger

A dog is vet-cleared and ready to publish, or a citizen submits an adoption application for a published dog.

## Workflow

1. Publish vet-cleared dogs to the public adoption directory (only cleared dogs are published).
2. Receive adoption applications.
3. **Phase 1 — Documents & identity:** verify valid ID and residence proof. *Fail → reject; Pass → next.*
4. **Phase 2 — Interview & background audit:** conduct the structured interview, score it. *Fail → reject; Pass → next.*
5. **Phase 3 — Home inspection (physical or virtual):**
   - **Approved** → **LOCK the dog's profile** (exclusivity engine) — no other application can proceed.
   - **Rejected** → reject the application; dog remains available.
6. **Phase 4 — Approval & digital lease:** approve; applicant signs the digital lease; capture the fee receipt. *Gate: signed lease + receipt.*
7. **Phase 5 — Handover & certificate:** complete the in-person handover; issue the adoption certificate; dog becomes adopted.
8. **Phase 6 — Post-adoption audits:** schedule and collect proof at **30, 90, and 180 days**; close the adoption as successful when complete.
9. Handle **foster-to-adopt** conversions, reusing existing data while generating the legal lease.

### Final Responsibility

Applicants are vetted through all six phases, the dog is locked from double-allocation, and every adoption completes legally with the required artifacts and follow-ups.

---

# 4.8 Foster Coordinator

## Responsibilities

The Foster Coordinator matches dogs that need a home environment with registered foster homes, places them, dispatches supplies, monitors daily care logs, and closes placements (return to shelter or foster-to-adopt). They maintain the register of foster homes with capacity and preferences.

## Trigger

A dog needs a foster home, or a foster family registers or reports a concern in a daily log.

## Workflow

1. Register and maintain **foster homes** (capacity and preferences).
2. Review dogs that need foster care.
3. **Match** a dog with a suitable approved home.
4. Approve the **placement**; dog status becomes fostered.
5. **Dispatch supplies** (food/equipment) to the foster home.
6. Monitor **daily care logs** (notes and media):
   - **Concerns** → follow up with the family or arrange veterinary review.
   - **Healthy progress** → continue.
7. Close the placement:
   - **Return to shelter** → reassign a kennel; close the foster placement.
   - **Foster-to-adopt** → start the adoption pipeline reusing foster data; generate the digital lease.

### Final Responsibility

Every foster placement is matched, supplied, monitored through daily logs, and closed to a defined outcome (return or foster-to-adopt).

---

# 4.9 Volunteer Coordinator

## Responsibilities

The Volunteer Coordinator manages the volunteer workforce: onboarding, shift posting, capacity, attendance, and hour certification.

## Trigger

A volunteer applies to join, a shift needs to be scheduled, or volunteer hours need certification.

## Workflow

1. Review and **onboard** new volunteers (record skills, availability, emergency contact).
2. **Post shifts** with roles and capacity limits.
3. Approve/adjust **self-registrations**; the system enforces capacity limits (full shifts block new registrations).
4. Monitor **check-in** and **check-out** on shift days.
5. **Certify** recorded volunteer hours.

### Final Responsibility

Volunteers are onboarded, shifts are filled within capacity, attendance is recorded, and hours are certified.

---

# 4.10 Inventory Manager

## Responsibilities

The Inventory Manager owns stock across facilities: quantities, reorder levels, expiry dates, stock movements (arrival, transfer, consumption), and requisitions. They respond to low-stock and expiry alerts to keep operations supplied.

## Trigger

Stock arrives or is consumed, a low-stock/expiry alert fires, or a requisition is raised.

## Workflow

1. Record **stock arrival** at facilities; update quantities.
2. Record **consumption** during operations.
3. Process **transfers** between facilities (adjust quantities at both ends).
4. Respond to **low stock** and **imminent expiry** alerts.
5. Process **requisitions** to replenish stock via vendors or internal transfer.
6. Receive replenished stock (arrival → quantity updated).

### Final Responsibility

Stock is accurate, movements are fully logged, alerts are acted on, and requisitions keep operations supplied.

---

# 4.11 Finance User

## Responsibilities

The Finance User manages the money side: donations, expenses, sponsorships, and financial reporting. They record expenses with category and cost allocation to branch/case, verify donation flows, and produce exportable financial summaries for audits and grant reporting.

## Trigger

A donation or sponsorship is received, an expense needs recording, or a financial report is required.

## Workflow

1. Review incoming **donations** (one-time, recurring, sponsorship) — system auto-generates and emails tax receipts.
2. Monitor sponsorship status and progress updates for dog-specific sponsors.
3. Record **expenses** with category and cost allocation (branch and/or case).
4. Review **financial summaries** — donations vs. expenses.
5. **Export reports** for auditing and grant reporting.
6. Reconcile donation and expense records (full donation-to-expense auditability).

### Final Responsibility

Every donation and expense is recorded and traceable, receipts are issued automatically, and financial reports are accurate and exportable.

---

# 4.12 Volunteer

## Responsibilities

The Volunteer is an active workforce member who self-registers for shifts within capacity, attends shifts, and logs hours. Volunteers can view shifts, register within capacity limits, check in/out, and have their hours certified.

## Trigger

A volunteer wants to sign up for an upcoming shift, or arrives at a shift to work.

## Workflow

1. Sign up/onboard through the volunteer process (recorded by the Volunteer Coordinator).
2. Browse available **shifts** (role and capacity shown).
3. **Self-register** for a shift:
   - **Shift full** → registration blocked; choose another shift.
   - **Capacity available** → registered.
4. On shift day, **check in** (recorded).
5. Work the shift.
6. **Check out** (recorded) — hours computed.
7. Hours are **certified** by the Volunteer Coordinator and added to the volunteer record.

### Final Responsibility

The volunteer's participation is registered, attended, and certified, with hours recorded for the organisation.

---

# 4.13 Foster Family

## Responsibilities

The Foster Family provides home-based care for a fostered dog. They view the fostered dog's profile and submit **daily care logs** with notes and media, keeping the care team informed of the dog's health and behaviour.

## Trigger

A dog is placed with the foster family, or the family is due to submit a daily care log.

## Workflow

1. Receive the placed dog (placement arranged by the Foster Coordinator).
2. View the fostered dog's profile and any care instructions.
3. Submit **daily care logs** (notes + photos/video) as required.
4. Respond to coordinator feedback or arrange veterinary review when concerns arise.
5. Continue until the placement closes (return to shelter or foster-to-adopt).

### Final Responsibility

The fostered dog is cared for at home with a complete daily log record that supports the care team's decisions.

---

# 4.14 Donor

## Responsibilities

The Donor contributes to the organisation through one-time donations, recurring donations, or dog-specific sponsorships. Donors receive tax receipts automatically, can view their donation history, and see the impact of their giving (including sponsorship progress updates).

## Trigger

A donor decides to give, or wants to check their contribution history and receipts.

## Workflow

1. Choose an amount and a **target** (one-time, recurring, or dog-specific sponsorship).
2. Complete payment through the payment gateway.
3. **Payment succeeds** → system records the donation and emails the **tax receipt**.
4. View **donation history** and download receipts from the account.
5. Receive **progress updates** for recurring donations and sponsorships.
6. Continue giving or sponsor additional dogs as desired.

### Final Responsibility

The donor's contribution is received, receipted, and visible — with transparent impact — building trust and repeat contributions.

---

# 4.15 General Public User

## Responsibilities

The General Public User is the citizen engaging with the Public Service Portal: reporting emergency rescues, browsing and applying to adopt, using lost-and-found, and signing up to volunteer. Public actions become internal work items instantly and without re-keying.

## Trigger

A citizen needs to report a rescue, wants to adopt or foster, lost or found a dog, or wants to volunteer.

## Workflow

1. **Report a rescue** — guided wizard (auto-save, geolocation, animal details, media, anonymous or identified) → system creates a tracked rescue case.
2. **Browse the adoption directory** — view vet-cleared dog profiles (SSR/ISR for fast, indexable, shareable pages).
3. **Apply to adopt** — submit an adoption application → enters the six-phase vetting pipeline.
4. **Use lost-and-found** — post a lost pet or found animal → the matching engine works to reunite.
5. **Sign up to volunteer** — register interest → Volunteer Coordinator onboards.
6. **Track status** — use the tracking key from a rescue report to follow the case.

### Final Responsibility

The citizen's needs are converted into tracked work items in the system, with live status visibility and no re-keying by staff.

---

# 5. End-to-End User Scenarios

The scenarios below walk through complete, realistic journeys through the system, showing exactly which roles become involved and in what order.

---

## Scenario 1 — "I found an injured dog."

### Scenario

A citizen (Priya) spots an injured stray dog on a roadside and wants to get help for it as quickly as possible.

### Trigger

Priya finds the injured dog and opens the PawGuard rescue reporting wizard.

### Workflow

1. **General Public User** — Priya opens the rescue wizard and answers the guided questions: location (address, landmark, GPS), animal condition, and behavioral indicators. The wizard auto-saves each step.
2. **General Public User** — Priya attaches up to 5 photos or a short video (≤ 50 MB combined) and submits the report (she may choose to stay anonymous or give contact details).
3. **System** — Creates a rescue case with a unique tracking key (e.g. `RES-20260727-889`), status **REPORTED**, and pushes it to the dispatch queue.
4. **Rescue Coordinator** — Reviews the report, confirms it is real, and verifies the case → **VERIFIED**.
5. **Rescue Coordinator** — Assigns a Rescue Agent and a vehicle from the Dispatch Control Board → **DISPATCHED**; agent notified via push.
6. **Rescue Agent (Field)** — Accepts, navigates via GPS to the location, contacts Priya, and confirms visual contact → **LOCATED**.
7. **Rescue Agent (Field)** — Secures the dog in the vehicle → **RESCUED** — and transports it to the shelter.
8. **Shelter Manager** — Admits the dog → **ADMITTED** — assigns a kennel; the system automatically creates the **Dog Master File**.
9. **Veterinarian** — Performs the intake exam, treatment, and vaccinations; schedules due-dose reminders.
10. **System** — Priya can track the case status with her tracking key and sees that help came.

### Final Outcome

The injured dog is rescued, admitted, and receiving veterinary care; Priya's report became a tracked internal work item with zero re-keying.

---

## Scenario 2 — "I want to adopt a dog."

### Scenario

A citizen wants to give a shelter dog a home. They browse the directory, find a suitable dog, and apply.

### Trigger

The citizen opens the adoption directory and submits an application for a vet-cleared dog.

### Workflow

1. **General Public User** — Browsers the adoption directory (only **vet-cleared** dogs are published) and views the dog's profile.
2. **General Public User** — Submits an adoption application with household details.
3. **Adoption Coordinator** — Verifies documents and identity (**Phase 1**); passes valid applicants to interview.
4. **Adoption Coordinator** — Conducts the structured interview and background audit (**Phase 2**).
5. **Adoption Coordinator** — Performs the home inspection (**Phase 3**). On approval, the **exclusivity engine locks the dog's profile** — no other application can proceed for this dog.
6. **Adoption Coordinator** — Approves the adoption; the applicant signs the **digital lease** and pays the adoption fee (**Phase 4**).
7. **Adoption Coordinator** — Completes the in-person handover and issues the **adoption certificate** (**Phase 5**).
8. **System** — Schedules post-adoption audits at **30, 90, and 180 days** (**Phase 6**); the coordinator collects proof at each milestone.
9. **General Public User (now adopter)** — Welcomes the dog home; follows up with the coordinator at each audit.

### Final Outcome

The adopter receives a dog that was structurally guaranteed to be allocated only to them, through a documented legal adoption with certificate and follow-ups.

---

## Scenario 3 — "I want to become a foster parent."

### Scenario

A family wants to provide a temporary home for a dog that needs one (recovery, space, or special needs).

### Trigger

The family registers interest in fostering a dog.

### Workflow

1. **General Public User** — Submits a foster home registration with capacity and preferences.
2. **Foster Coordinator** — Reviews and registers the foster home profile.
3. **Foster Coordinator** — Matches a dog that needs foster care with this approved home.
4. **Foster Coordinator** — Approves the placement; the dog's status becomes **fostered**; supplies are dispatched to the home.
5. **Foster Family** — Cares for the dog and submits **daily care logs** with notes and media.
6. **Foster Coordinator** — Monitors the logs and raises concerns if any.
7. **Foster Coordinator** — Closes the placement:
   - **Return** → dog returns to shelter and is reassigned a kennel.
   - **Foster-to-adopt** → the family adopts; the adoption pipeline reuses the foster data and generates the legal lease.

### Final Outcome

The dog receives documented home-based care, and the placement ends in either a healthy return to shelter or a foster-to-adopt adoption.

---

## Scenario 4 — "I want to volunteer."

### Scenario

A citizen wants to contribute their time by volunteering at PawGuard.

### Trigger

The citizen signs up to volunteer on the public portal.

### Workflow

1. **General Public User** — Submits a volunteer application with skills and availability.
2. **Volunteer Coordinator** — Reviews and onboards the volunteer.
3. **Volunteer Coordinator** — Posts shifts with roles and capacity.
4. **Volunteer** — Browsers shifts and self-registers (the system enforces capacity limits).
5. **Volunteer** — Checks in at the shift; works; checks out; hours are computed.
6. **Volunteer Coordinator** — Certifies the recorded hours.

### Final Outcome

The volunteer is onboarded, attends registered shifts within capacity, and earns certified volunteer hours.

---

## Scenario 5 — "I found someone's lost pet."

### Scenario

A citizen finds a dog that appears to be someone's lost pet and wants to help reunite it with its owner.

### Trigger

The citizen finds the dog and submits a **found animal** post on the lost-and-found module.

### Workflow

1. **General Public User** — Submits a **found animal post** (observed breed, colour, location, photos) → status **active**.
2. **System (Matching Engine)** — Cross-matches the found post against **lost pet posts** on proximity, breed, colour, and timing.
3. **Decision:**
   - **Low correlation** → posts stay pooled for continued matching.
   - **High correlation (≥ threshold)** → the system notifies staff of a high-confidence match.
4. **Staff (Rescue Centre Administrator / coordinator)** — Verifies the match against the lost post.
5. **Staff** — Runs **ownership verification** — microchip registration, vet bills, or photo proof — before any contact details are released.
6. **Decision:**
   - **Verification fails** → contact details withheld; case closed.
   - **Verification passes** → contact details are released to both parties.
7. **General Public Users** — Owner and finder coordinate the reunion; the posts are marked **resolved**.

### Final Outcome

The lost dog is reunited with its verified owner, with the match and claim fully documented and the posts resolved.

---

## Scenario 6 — "I want to donate."

### Scenario

A donor (Meera) wants to support the organisation and see her impact.

### Trigger

Meera opens the donations page and decides to give.

### Workflow

1. **Donor** — Selects an amount and target: one-time donation, recurring donation, or a dog-specific **sponsorship**.
2. **Donor** — Pays through the payment gateway.
3. **Decision:**
   - **Payment fails/abandoned** → donation recorded as pending/failed; Meera can retry.
   - **Payment succeeds** → donation recorded as successful.
4. **System** — Generates the **tax receipt** and **emails it automatically**.
5. **Donor** — Views her donation history and downloads receipts from her account.
6. **System** — Sends **progress updates** for recurring donations and sponsorships so Meera sees the impact of her giving.
7. **Finance User** — The donation appears in financial summaries; expenses are allocated to branches/cases, preserving full donation-to-expense auditability.

### Final Outcome

The donation is received, receipted automatically, visible in the donor's history, and traceable in the organisation's financial reports.

---

## Scenario 7 — "I want to report a complaint."

### Scenario

A citizen or staff member is unhappy with a service interaction and wants to raise a complaint.

### Trigger

The user raises a complaint through the portal or app.

### Workflow

1. **General Public User (or staff)** — Submits a complaint with details, category, and priority.
2. **System** — Records the complaint and routes it to the **responsible staff** member.
3. **System** — Starts the **SLA countdown** for resolution.
4. **Decision:**
   - **Resolved within SLA** → continue to resolution.
   - **SLA breached / approaching breach** → system **escalates** the complaint (e.g. to Rescue Centre Administrator) and notifies.
5. **Staff (assigned)** — Investigates and resolves the complaint; the **resolution is logged** with the outcome and rationale.
6. **System** — Invites the complainant to complete a **satisfaction survey**; responses are recorded.

### Final Outcome

The complaint is resolved within (or escalated beyond) its SLA, the resolution is logged, and the complainant's satisfaction is captured.

---

## Scenario 8 — "A veterinarian clears a dog for adoption."

### Scenario

A shelter dog has completed its medical care and is ready to be considered for adoption.

### Trigger

The dog is admitted to the shelter and requires the veterinary care and clearance that unlock adoption.

### Workflow

1. **Shelter Manager** — Admits the dog and assigns a kennel; the system creates the **Dog Master File**.
2. **Veterinarian** — Performs the **intake exam** and records findings on the dog's medical record.
3. **Veterinarian** — Delivers treatments/surgeries as needed and records them.
4. **Veterinarian** — Administers vaccinations and schedules due-dose reminders.
5. **Veterinarian** — Decides on **clearance**:
   - **Not cleared** → dog remains in care; further treatment scheduled; adoptability gate stays closed.
   - **Cleared** → issues the veterinary clearance (vet-only write permission).
6. **System** — Marks the dog eligible to be **adoptable**; the clearance appears on the dog's timeline.
7. **Adoption Coordinator** — Publishes the cleared dog to the public **adoption directory**.
8. **Adoption Coordinator** — Runs the six-phase vetting pipeline for applicants (see Scenario 2).

### Final Outcome

The dog is vet-cleared, published to the adoption directory, and enters the adoption pipeline — with 100% medical compliance structurally guaranteed.

---

# 6. Role Interaction Matrix

The matrix below summarises every major workflow: who starts it, which roles carry it forward, and how it ends.

| # | Workflow | Starts With | Next Role | Next Role | Ends With |
|---|---|---|---|---|---|
| 1 | **Emergency Rescue** | General Public User (report) | Rescue Coordinator (verify & dispatch) | Rescue Agent (field) | Animal admitted to shelter (or case rejected with rationale) |
| 2 | **Rescue Dispatch** | Rescue Coordinator (assign resources) | Rescue Agent (execute) | Shelter Manager (receive) | Case ADMITTED; Dog Master File created |
| 3 | **Field Escalation** | Rescue Agent (request) | Rescue Coordinator (decide) | Backup / Vet / Law Enforcement | Escalation resolved; operation continues or closes |
| 4 | **Shelter Admission** | Rescue Agent (transport) | Shelter Manager (admit & kennel) | System (create Dog Master File) | Dog housed within capacity; profile created |
| 5 | **Shelter Transfer** | Shelter Manager (request) | Sender confirm | Receiver confirm | Kennel reassigned at receiving facility |
| 6 | **Medical & Veterinary** | Shelter Manager (admission) | Veterinarian (exam/treatment) | Veterinarian (clearance) | Dog vet-cleared and eligible to be adoptable |
| 7 | **Adoption** | General Public User (apply) | Adoption Coordinator (six-phase vetting) | System (exclusivity lock + certificate) | Adopted; certificate issued; follow-ups scheduled |
| 8 | **Foster Placement** | General Public User (register home) | Foster Coordinator (match & place) | Foster Family (daily logs) | Return to shelter or foster-to-adopt |
| 9 | **Volunteer Management** | General Public User (sign up) | Volunteer Coordinator (onboard & post shifts) | Volunteer (attend) | Hours checked in/out and certified |
| 10 | **Lost & Found** | General Public User (lost/found post) | Matching Engine (auto match) | Staff (verify + ownership check) | Reunion; posts resolved |
| 11 | **Donations & Sponsorship** | Donor (give) | Payment Gateway (pay) | System (receipt + history) | Donation recorded; receipt emailed; impact visible |
| 12 | **Inventory** | Inventory Manager / Staff (arrival, consumption) | System (alerts) | Inventory Manager (requisition) | Stock replenished; movements logged |
| 13 | **Vehicle / Fleet** | Rescue Coordinator (assign vehicle) | Rescue Agent (use in field) | System (return to availability) | Vehicle returned to fleet availability |
| 14 | **Complaints** | General Public / Staff (raise) | Assigned Staff (resolve) | System (SLA escalation + survey) | Resolution logged; satisfaction survey completed |
| 15 | **Reporting & Analytics** | Any Staff (view dashboard) | System (live metrics) | Any Role (export) | Report exported for audit / grant reporting |
| 16 | **Authentication & Sessions** | Any User (sign in) | System (JWT + refresh) | System (MFA for admins) | Valid session; activity audit-logged |

---

# 7. Complete System Flowcharts

The flowcharts below show each major journey end-to-end with every decision branch.

---

## 7.1 Rescue Flowchart

```
General Public User / Field Staff
            │
            ▼
   Rescue Report Wizard (auto-save, geolocation, media)
            │
            ▼
   Rescue Case created  (tracking key, status = REPORTED)
            │
            ▼
   Rescue Coordinator reviews on Dispatch Control Board
            │
            ├── Invalid / duplicate / unlocatable ──► REJECTED (rationale required)
            │
            ▼
        VERIFIED
            │
            ▼
   Coordinator assigns Agent(s) + Vehicle + Equipment ──► DISPATCHED
            │
            ▼
   Agent navigates (GPS), contacts reporter, confirms visual
            │
            ▼
        LOCATED
            │
            ├── Failure (fled / inaccessible / false report) ──► REJECTED (outcome code)
            │
            ▼
   Animal secured in vehicle ──► RESCUED
            │        (escalation available at any point:
            │         backup personnel / vet transport / law enforcement)
            ▼
   Transported to shelter
            │
            ▼
   Shelter Manager admits ──► ADMITTED ──► Dog Master File created
            │
            ▼
   Veterinarian (exams, treatment, clearance)
            │
            ▼
   Adoption pipeline (see 7.2)
```

---

## 7.2 Adoption Flowchart

```
Veterinarian issues clearance (vet-only)
            │
            ▼
   Dog marked adoptable ──► published to public directory
            │
            ▼
   Applicant browses & applies
            │
            ▼
   Phase 1  Document & identity verification ──► fail: rejected
            │ pass
            ▼
   Phase 2  Interview & background audit ──► fail: rejected
            │ pass
            ▼
   Phase 3  Home inspection
            │
            ├── approved ──► ★ Exclusivity Engine LOCKS the dog profile
            └── rejected ──► application rejected; dog stays available
            │
            ▼
   Phase 4  Approval + digital lease signing + fee receipt
            │
            ▼
   Phase 5  Handover ──► adoption certificate issued ──► dog = adopted
            │
            ▼
   Phase 6  Post-adoption audits at 30 / 90 / 180 days
            │
            ▼
        Completed
```

---

## 7.3 Foster Flowchart

```
General Public User registers as foster home
            │
            ▼
   Foster Coordinator registers home (capacity + preferences)
            │
            ▼
   Coordinator matches dog with approved home
            │
            ▼
   Placement approved ──► dog = fostered; supplies dispatched
            │
            ▼
   Foster Family submits daily care logs (notes + media)
            │
            ▼
   Coordinator monitors logs
            │
            ├── concerns ──► follow-up / veterinary review
            │
            ▼
   Placement closes
            │
            ├── return to shelter ──► kennel reassigned; placement closed
            └── foster-to-adopt ──► adoption pipeline (reuses data + legal lease)
```

---

## 7.4 Volunteer Flowchart

```
General Public User signs up
            │
            ▼
   Volunteer Coordinator onboards
            │
            ▼
   Coordinator posts shift (role + capacity)
            │
            ▼
   Volunteer self-registers
            │
            ├── shift full ──► registration blocked; choose another shift
            │
            ▼
   Check-in ──► work shift ──► check-out ──► hours computed
            │
            ▼
   Volunteer Coordinator certifies hours
            │
            ▼
        Recorded & certified
```

---

## 7.5 Lost & Found Flowchart

```
Owner posts LOST pet        Finder posts FOUND animal
            │                          │
            └──────────►  Matching Engine (proximity, breed, colour, time)
                                    │
                    ┌───────────────┴───────────────┐
              low correlation              high correlation (≥ threshold)
                    │                                   │
            stays pooled                          staff notified
                    │                                   ▼
                    │                        Staff verify the match
                    │                                   │
                    │                    ┌──────────────┴─────────────┐
                    │                not a match                potential match
                    │                    │                              │
                    │                    │                              ▼
                    │                    │               Ownership verification
                    │                    │               (microchip / vet bills / photo)
                    │                    │                    │
                    │                    │         ┌──────────┴──────────┐
                    │                    │     verification fails    verification passes
                    │                    │         │                       │
                    │                    │   contact withheld;      contact details
                    │                    │   case closed             released to parties
                    │                    │                             │
                    │                    │                             ▼
                    │                    │                       Reunion ──► posts RESOLVED
```

---

## 7.6 Donations Flowchart

```
Donor selects amount + target
  (one-time / recurring / dog-specific sponsorship)
            │
            ▼
   Payment via gateway
            │
            ├── failed / abandoned ──► recorded pending/failed; retry
            │
            ▼
   Payment succeeds ──► donation recorded (success)
            │
            ▼
   Tax receipt generated ──► emailed automatically
            │
            ▼
   Donor history updated; receipts downloadable
            │
            ▼
   Progress updates for recurring donations / sponsorships
            │
            ▼
   Finance reports (donations vs. expenses, exportable)
```

---

## 7.7 Authentication Flowchart

```
User submits email + password
            │
            ▼
   Credentials verified (Argon2id)
            │
            ├── invalid ──► access denied
            │
            ▼
   Administrative role? ──► yes ──► TOTP MFA required (verify code)
            │                                    ├── invalid ──► access denied
            ▼                                    └── valid ──► continue
   Access token (15 min) + rotating refresh token issued
            │
            ▼
   Session active (multi-device, revocable)
            │
            ▼
   Every request: server-side RBAC + PBAC + branch scope check
            │
            ├── missing permission ──► 403 blocked
            │
            ▼
   Access token expires ──► refresh (token rotates)
            │
            ├── refresh invalid / revoked ──► sign in again
            │
            ▼
   Sign out ──► session revoked; all events audit-logged
```

---

## 7.8 End-to-End Master Flowchart (Full System)

```
Public User ──► Rescue Report ──► Coordinator ──► Agent ──► Shelter ──► Veterinarian ──► Recovery ──► Adoption ──► Post-Adoption ──► Completed
                        │            │            │            │            │            │
                        │            ▼            ▼            ▼            ▼            ▼
                        │      (verify)    (dispatch)   (admit)    (clearance)  (six phases)
                        ▼
                   REJECTED (invalid/failure, rationale required)

Supporting flows sustain the above at every stage:
  Foster placement · Volunteer shifts · Lost & Found matching · Donations & sponsorships
  Inventory & fleet · Notifications & complaints · Reporting & analytics · Auth & sessions
```

---

*End of document — PawGuard Complete Workflow Documentation.*










