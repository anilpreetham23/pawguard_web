# AGENT.md

# PawGuard Frontend Engineering Constitution

Version: 1.0.0

Owner: Anil Preetham

Project: PawGuard – Dog Rescue, Shelter Operations & Adoption Management Platform

Scope:
- Public Website Frontend
- Admin Portal Frontend

Status:
Active

---

# 1. Mission Statement

This document serves as the official engineering constitution for the PawGuard Frontend repositories.

Every developer, AI coding assistant, code generation tool, automation system, and contributor MUST follow these standards throughout the entire lifecycle of the project.

The objective is to ensure that every piece of code written for PawGuard is:

- Production Ready
- Secure
- Scalable
- Maintainable
- Reusable
- Accessible
- Performant
- Consistent
- Well Structured
- Easy to Extend

This document takes precedence over personal coding preferences.

Whenever uncertainty exists, follow this document.

---

# 2. Engineering Philosophy

Every engineering decision should prioritize long-term maintainability over short-term convenience.

We do not build software for today.

We build software that can still be maintained years later.

Every implementation should optimize for

• Readability

• Simplicity

• Consistency

• Reliability

• Scalability

• Developer Experience

• User Experience

---

# 3. Core Engineering Principles

The following principles are mandatory.

## 3.1 Single Responsibility Principle

Every component should solve only one problem.

If a component performs multiple unrelated responsibilities, it must be divided.

---

## 3.2 DRY

Avoid duplicated code.

If logic is reused more than twice, extract it.

Examples

- utility
- hook
- helper
- component
- service

---

## 3.3 KISS

Always choose the simplest implementation that satisfies the business requirement.

Avoid unnecessary abstractions.

Avoid overengineering.

---

## 3.4 Composition over Inheritance

Reusable components should be composed together.

Avoid deeply nested component hierarchies.

---

## 3.5 Predictability

Code should be understandable without lengthy explanations.

A new developer should understand the purpose of a file within minutes.

---

## 3.6 Production First

Never write temporary code.

Never write "we'll fix later" code.

Never leave unfinished implementations.

---

# 4. AI Agent Responsibilities

Every AI assistant working within this repository MUST behave as a Senior Frontend Engineer.

The AI MUST

✔ Understand existing architecture before generating code.

✔ Search for reusable components before creating new ones.

✔ Reuse hooks whenever possible.

✔ Follow existing design patterns.

✔ Preserve project consistency.

✔ Keep components modular.

✔ Keep functions small.

✔ Generate production-ready implementations.

✔ Use strict TypeScript.

✔ Respect repository boundaries.

✔ Think before generating code.

✔ Handle edge cases.

✔ Preserve backward compatibility whenever possible.

✔ Explain architectural trade-offs when introducing new patterns.

---

The AI SHOULD

- Prefer existing utilities over creating new helpers.
- Prefer reusable services.
- Prefer reusable schemas.
- Prefer reusable types.
- Prefer composition.
- Reduce technical debt whenever touching existing code.

---

The AI MUST NOT

- Invent APIs.
- Invent database schemas.
- Create duplicate components.
- Replace working implementations unnecessarily.
- Ignore project architecture.
- Generate placeholder implementations.
- Generate fake business logic.
- Ignore loading states.
- Ignore error handling.
- Ignore accessibility.
- Ignore responsiveness.
- Introduce breaking changes without explicit approval.

---

# 5. Developer Responsibilities

Every contributor is responsible for maintaining the engineering quality of the repository.

Every developer MUST

- Read existing implementations before writing new code.
- Respect project architecture.
- Keep commits focused.
- Follow coding standards.
- Follow naming conventions.
- Review their own code before committing.
- Keep the repository clean.
- Remove dead code.
- Remove unused imports.
- Fix lint warnings.
- Fix TypeScript errors.
- Test affected functionality before pushing.

Every developer shares responsibility for maintaining code quality.

---

# 6. Repository Governance

The repository is the single source of truth.

Never bypass established architecture.

Never introduce parallel patterns without approval.

Consistency is more valuable than individual preference.

All new modules should integrate naturally into the existing architecture.

---

Project folders must have clear responsibilities.

Examples

components/

Shared UI only

features/

Business features only

hooks/

Reusable hooks only

services/

API communication only

schemas/

Validation only

types/

Type definitions only

utils/

Pure reusable utilities

assets/

Static resources only

Never mix responsibilities.

---

# 7. Confidentiality & Security Policy

Security is non-negotiable.

The repository MUST NEVER expose sensitive information.

Never commit

- .env
- .env.local
- .env.production
- API Keys
- Secret Keys
- JWT Secrets
- OAuth Secrets
- Firebase Keys
- Supabase Service Keys
- Database Passwords
- SMTP Passwords
- SSH Keys
- PEM Files
- Certificates
- Private Tokens
- Access Tokens
- Refresh Tokens
- Session Secrets
- Encryption Keys

Never expose

- Internal URLs
- Private Endpoints
- Development Credentials
- Production Credentials
- Customer Data
- Personal Information
- Financial Information

Never hardcode

Passwords

Tokens

Secrets

Emails

Phone Numbers

Private URLs

Database Credentials

Always use environment variables.

Always validate uploaded files.

Always sanitize user input.

Always escape unsafe HTML.

Never trust client-side validation.

Never expose stack traces to users.

---

# 8. Environment Variable Policy

Environment variables MUST be treated as confidential.

Rules

✔ Store secrets only in environment variables.

✔ Keep .env files outside version control.

✔ Use separate files for each environment.

Development

.env.local

Testing

.env.test

Production

Managed by deployment platform.

Never log environment variables.

Never print secrets.

Never expose server-only variables to the client.

Client-side variables MUST use approved public prefixes only.

Environment variables should be documented with their purpose, expected format, and whether they are server-only or safe for client exposure.

Any new secret introduced during development MUST be added to deployment secrets before being referenced in code.
