import type {
  BlogPost,
  CommunityEvent,
  PartnerNGO,
  VolunteerOpportunity,
} from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "how-our-volunteers-saved-50-animals-in-one-month",
    title: "How Our Volunteers Saved 50 Animals in One Month",
    category: "rescue-stories",
    shortDescription:
      "From storm drains to highways, a month of relentless teamwork brought 50 animals to safety. Here's how they did it.",
    author: {
      name: "Dr. Elena Vasquez",
      role: "Rescue Coordinator",
      initials: "EV",
      tone: "sky",
    },
    publishedAt: "2026-07-28",
    readTimeMinutes: 6,
    featured: true,
    coverTone: "sky",
    coverEmoji: "🐾",
    tags: ["rescue", "volunteers", "community"],
    sections: [
      {
        heading: "A Month Like No Other",
        paragraphs: [
          "When July began, none of us could have predicted the pace of the weeks ahead. Between a series of summer storms, a spike in owner surrenders, and three urgent highway rescues, our volunteer network answered the call 312 times.",
          "Each rescue is its own story — a kitten plucked from a storm drain, a senior dog found wandering a busy interchange, a litter of puppies discovered in an abandoned shed. Together, they paint a picture of what coordinated, community-powered rescue looks like.",
        ],
      },
      {
        heading: "The Power of Many Hands",
        paragraphs: [
          "None of these rescues would have been possible without our 40+ active volunteers and a growing roster of foster families. Transport volunteers logged over 1,200 miles in a single week, while fosterers opened their homes to more than two dozen animals in recovery.",
          "Our dispatch group chat became a round-the-clock command center. Volunteers shared live updates, offered rides, and coordinated supplies in real time. When one person couldn't make it, three others stepped up within minutes.",
        ],
      },
      {
        heading: "What's Next",
        paragraphs: [
          "All 50 animals are now safe, and 34 have already found or are on track to find permanent homes. The remaining 16 are recovering in foster care or at our shelter.",
          "If this month proved anything, it's that small acts of kindness, multiplied across a community, can change dozens of lives. We hope you'll join us next month — as a volunteer, a foster, or a friend.",
        ],
      },
    ],
    quote: {
      text: "We didn't save 50 animals because we're superheroes. We saved them because hundreds of ordinary people said yes when it mattered.",
      attribution: "Dr. Elena Vasquez",
    },
    gallery: [
      { tone: "sky", emoji: "🐕", caption: "Volunteers preparing transport crates" },
      { tone: "teal", emoji: "🐈", caption: "A rescued kitten settling into foster care" },
      { tone: "indigo", emoji: "🚐", caption: "The transport van after a busy rescue day" },
    ],
    commentsCount: 24,
  },
  {
    slug: "complete-guide-to-adopting-your-first-rescue-dog",
    title: "The Complete Guide to Adopting Your First Rescue Dog",
    category: "adoption",
    shortDescription:
      "Thinking about adopting a rescue dog? Here's everything you need to know, from preparation to the first 30 days at home.",
    author: {
      name: "Marcus Bennett",
      role: "Adoption Counselor",
      initials: "MB",
      tone: "amber",
    },
    publishedAt: "2026-07-22",
    readTimeMinutes: 8,
    featured: true,
    coverTone: "amber",
    coverEmoji: "🐶",
    tags: ["adoption", "dogs", "guide"],
    sections: [
      {
        heading: "Why Rescue?",
        paragraphs: [
          "Every year, millions of dogs enter shelters. Choosing to adopt not only gives one of them a second chance, it also opens a space for the next animal in need. Rescue dogs aren't 'broken' — they're often the most grateful, loyal companions you'll ever meet.",
          "Adoption also comes with practical wins: most rescues are vaccinated, spayed or neutered, and often already house-trained. Our team helps match you with a dog whose energy and needs fit your lifestyle.",
        ],
      },
      {
        heading: "Preparing Your Home",
        paragraphs: [
          "Before your new family member arrives, do a 'puppy-proof' sweep. Secure loose wires, tuck away shoes, and create a quiet corner with a bed, water, and toys where your dog can decompress.",
          "Stock up on food, bowls, a collar and leash, an ID tag, and a crate if you plan to crate-train. Set up your first vet visit within the first week so your dog starts on a healthy footing.",
        ],
      },
      {
        heading: "The First 30 Days",
        paragraphs: [
          "Expect an adjustment period. The 3-3-3 rule is a helpful guide: 3 days to decompress, 3 weeks to learn your routine, 3 months to truly bond. Patience and consistency are everything.",
          "Keep walks and feeding on a predictable schedule, use positive reinforcement, and give your dog plenty of quiet time. Before long, you'll wonder how you ever lived without them.",
        ],
      },
    ],
    quote: {
      text: "The 3-3-3 rule transformed how I guide new adopters. Patience isn't just helpful — it's the whole secret.",
      attribution: "Marcus Bennett",
    },
    gallery: [
      { tone: "amber", emoji: "🐕", caption: "A rescue dog settling into a new home" },
      { tone: "orange", emoji: "🦴", caption: "Essentials every new adopter should stock" },
      { tone: "teal", emoji: "🐶", caption: "A happy rescue on its first home walk" },
    ],
    commentsCount: 41,
  },
  {
    slug: "5-easy-ways-to-care-for-stray-animals-in-your-neighborhood",
    title: "5 Easy Ways to Care for Stray Animals in Your Neighborhood",
    category: "animal-welfare",
    shortDescription:
      "You don't need a shelter to help animals near you. These five simple actions can make a huge difference.",
    author: {
      name: "Sofia Nguyen",
      role: "Community Outreach Lead",
      initials: "SN",
      tone: "rose",
    },
    publishedAt: "2026-07-18",
    readTimeMinutes: 5,
    featured: false,
    coverTone: "rose",
    coverEmoji: "🐱",
    tags: ["strays", "tips", "welfare"],
    sections: [
      {
        heading: "Small Actions, Big Impact",
        paragraphs: [
          "Community animals live among us, and the people who care for them are often the difference between survival and suffering. You don't need a shelter or a rescue team to help — you just need a little awareness.",
          "Below are five practical, low-barrier ways you can make life better for the stray and feral animals around you, starting today.",
        ],
      },
      {
        heading: "The Five Actions",
        paragraphs: [
          "1. Provide fresh water daily, especially in hot or freezing weather. A simple bowl, refilled each morning, can save a life.",
          "2. Report injured animals to your local rescue hotline rather than looking away — a quick call can trigger a rescue within hours.",
          "3. Support TNR (trap-neuter-return) programs that humanely manage community cat colonies and reduce overpopulation.",
          "4. Offer shelter — a simple insulated box with a blanket gives animals somewhere safe from the elements.",
          "5. Share and advocate. Post about community animals, connect caretakers with resources, and encourage friends to adopt, not shop.",
        ],
      },
    ],
    quote: null,
    gallery: [
      { tone: "rose", emoji: "🥣", caption: "A water station set up for community cats" },
      { tone: "sky", emoji: "🏠", caption: "A simple insulated shelter for strays" },
    ],
    commentsCount: 18,
  },
  {
    slug: "why-microchipping-is-the-single-best-thing-you-can-do",
    title: "Why Microchipping Is the Single Best Thing You Can Do",
    category: "pet-care",
    shortDescription:
      "A collar can slip and a tag can fade — but a microchip lasts a lifetime. Here's what every pet parent needs to know.",
    author: {
      name: "Dr. Elena Vasquez",
      role: "Rescue Coordinator",
      initials: "EV",
      tone: "sky",
    },
    publishedAt: "2026-07-12",
    readTimeMinutes: 4,
    featured: false,
    coverTone: "emerald",
    coverEmoji: "💉",
    tags: ["microchipping", "pet-care", "safety"],
    sections: [
      {
        heading: "A Tiny Chip, A Lifetime of Protection",
        paragraphs: [
          "Studies consistently show that microchipped pets are far more likely to be reunited with their families. When a lost pet arrives at a shelter, the very first thing staff do is scan for a chip — and that scan is how the majority of reunions happen.",
          "The procedure takes seconds, feels like a routine vaccination, and lasts your pet's entire life. There's no battery, no maintenance, and nothing to charge.",
        ],
      },
      {
        heading: "What to Do After Chipping",
        paragraphs: [
          "Getting the chip implanted is only half the job. You must register your contact details with the chip's registry, and keep them updated whenever you move or change phone numbers.",
          "Every microchip has a unique ID linked to a database. Without current registration, that chip is just a tiny piece of technology waiting for a coincidence.",
        ],
      },
    ],
    quote: {
      text: "The most common reason a microchip fails is not the chip — it's outdated contact information.",
      attribution: "Dr. Elena Vasquez",
    },
    gallery: [
      { tone: "emerald", emoji: "💉", caption: "Microchipping is a quick, low-stress procedure" },
      { tone: "sky", emoji: "🐕", caption: "A reunited dog and its family" },
    ],
    commentsCount: 12,
  },
  {
    slug: "volunteering-changed-my-life-and-it-can-change-yours",
    title: "Volunteering Changed My Life — And It Can Change Yours",
    category: "volunteering",
    shortDescription:
      "A first-person story from a volunteer who walked in expecting to help animals and walked out with a whole new community.",
    author: {
      name: "Amelia Rhodes",
      role: "Volunteer & Advocate",
      initials: "AR",
      tone: "violet",
    },
    publishedAt: "2026-07-08",
    readTimeMinutes: 6,
    featured: false,
    coverTone: "violet",
    coverEmoji: "🤝",
    tags: ["volunteering", "personal-story"],
    sections: [
      {
        heading: "The First Step",
        paragraphs: [
          "I signed up to volunteer on a whim — a friend needed company at an adoption event, and I figured I'd help out for an afternoon. I had no idea that afternoon would reshape my weekends, my friendships, and my sense of purpose.",
          "By the end of the day I'd walked more dogs than I had in my entire life, and I'd met people who seemed to have an endless supply of patience and kindness. I wanted to be around that.",
        ],
      },
      {
        heading: "Finding My Place",
        paragraphs: [
          "I started with adoption events, then moved into shelter walks, and eventually trained to help with community outreach. Each role taught me something new — about animals, yes, but also about myself.",
          "Volunteering gave me confidence I didn't know I was missing. Coordinating a drive that found homes for 12 animals in one weekend is something I'll never forget.",
        ],
      },
      {
        heading: "What I'd Say to You",
        paragraphs: [
          "If you're even slightly curious, give it a try. You don't need experience, you don't need endless free time, and you don't need to be an 'animal person' in any special way.",
          "You just need to show up once. The animals — and the people — will do the rest.",
        ],
      },
    ],
    quote: {
      text: "I came for the animals. I stayed for the community. Turns out they're inseparable.",
      attribution: "Amelia Rhodes",
    },
    gallery: [
      { tone: "violet", emoji: "🎪", caption: "A busy adoption event" },
      { tone: "sky", emoji: "🐕‍🦺", caption: "Volunteers leading shelter walks" },
      { tone: "amber", emoji: "💬", caption: "Outreach volunteers connecting with the community" },
    ],
    commentsCount: 33,
  },
  {
    slug: "understanding-fearful-dogs-a-guide-for-new-fosters",
    title: "Understanding Fearful Dogs: A Guide for New Fosters",
    category: "pet-care",
    shortDescription:
      "Many rescue dogs arrive scared. Learn to read their body language, build trust, and help them blossom in foster care.",
    author: {
      name: "Marcus Bennett",
      role: "Adoption Counselor",
      initials: "MB",
      tone: "amber",
    },
    publishedAt: "2026-07-02",
    readTimeMinutes: 7,
    featured: false,
    coverTone: "teal",
    coverEmoji: "🐕",
    tags: ["fostering", "dogs", "training"],
    sections: [
      {
        heading: "Why Rescue Dogs Can Be Fearful",
        paragraphs: [
          "A dog's past shapes its present. Dogs who've experienced abandonment, neglect, or trauma often arrive in foster care unsure of the world around them. Their fear isn't a flaw — it's a survival response.",
          "Understanding where that fear comes from is the first step to helping a dog feel safe again. And a safe dog is a dog ready to heal.",
        ],
      },
      {
        heading: "Reading the Signs",
        paragraphs: [
          "A tucked tail, flattened ears, whale eye, lip licking, and yawning are all classic signs of stress in dogs. Learning to spot these signals helps you respond calmly instead of pushing too fast.",
          "Give fearful dogs space, avoid looming over them, and let them approach you on their terms. A quiet voice, slow movements, and high-value treats work wonders.",
        ],
      },
      {
        heading: "Building a Foundation of Trust",
        paragraphs: [
          "Trust is built in tiny, consistent moments: a gentle walk, a shared meal, a calm presence. Set predictable routines so your foster dog knows what to expect each day.",
          "Celebrate small wins. The first time a shy dog wags its tail at you is a milestone worth a treat — for both of you.",
        ],
      },
    ],
    quote: null,
    gallery: [
      { tone: "teal", emoji: "🐕", caption: "A foster dog enjoying quiet time" },
      { tone: "sky", emoji: "🛏️", caption: "Creating a safe corner for a nervous rescue" },
    ],
    commentsCount: 27,
  },
  {
    slug: "community-events-recap-summer-adoption-drive",
    title: "Community Events Recap: Summer Adoption Drive",
    category: "community-news",
    shortDescription:
      "Sunshine, wagging tails, and 23 adoptions. Here's what happened at our biggest community event of the summer.",
    author: {
      name: "Sofia Nguyen",
      role: "Community Outreach Lead",
      initials: "SN",
      tone: "rose",
    },
    publishedAt: "2026-06-26",
    readTimeMinutes: 5,
    featured: false,
    coverTone: "orange",
    coverEmoji: "🎉",
    tags: ["events", "adoption", "recap"],
    sections: [
      {
        heading: "A Day to Remember",
        paragraphs: [
          "Last Saturday, our biggest adoption drive of the year brought together 300+ community members, 35 shelter animals, and volunteers from three cities. By sunset, 23 animals had found their forever homes.",
          "The energy was electric — families meeting their new best friends, kids learning gentle handling at our pet-care station, and a steady stream of adoptions being finalized all day long.",
        ],
      },
      {
        heading: "More Than Adoptions",
        paragraphs: [
          "The event was about more than adoptions. We hosted microchipping sessions that protected 58 pets, collected 400 pounds of food donations, and signed up 27 new volunteers on the spot.",
          "Our education tent ran workshops on pet care and TNR programs, and the foster fair connected 9 families with fostering opportunities.",
        ],
      },
      {
        heading: "Thank You",
        paragraphs: [
          "To every volunteer, donor, family, and furry friend who made the day possible — thank you. Community events like this are the heartbeat of our mission.",
          "Mark your calendars: our next drive is in September, and it's going to be even bigger.",
        ],
      },
    ],
    quote: {
      text: "23 adoptions in one day is proof that when a community shows up, animals don't have to wait long for their forever homes.",
      attribution: "Sofia Nguyen",
    },
    gallery: [
      { tone: "orange", emoji: "🎪", caption: "The adoption drive in full swing" },
      { tone: "amber", emoji: "🐶", caption: "Newly adopted pups meeting their families" },
    ],
    commentsCount: 15,
  },
  {
    slug: "the-importance-of-pet-first-aid-knowledge",
    title: "The Importance of Pet First Aid Knowledge",
    category: "animal-welfare",
    shortDescription:
      "Would you know what to do if your dog choked or your cat got hurt? A few simple skills could save a life.",
    author: {
      name: "Dr. Elena Vasquez",
      role: "Rescue Coordinator",
      initials: "EV",
      tone: "sky",
    },
    publishedAt: "2026-06-20",
    readTimeMinutes: 6,
    featured: false,
    coverTone: "indigo",
    coverEmoji: "🩹",
    tags: ["first-aid", "safety", "education"],
    sections: [
      {
        heading: "Why Every Pet Parent Should Know First Aid",
        paragraphs: [
          "In an emergency, the minutes before you reach the vet matter more than almost anything. Knowing how to stabilize a pet — what to do, what not to do, and when to move — can be the difference between life and loss.",
          "Pet first aid is easier than most people think. It's mostly calm, basic knowledge: how to check breathing, control bleeding, and safely transport an injured animal.",
        ],
      },
      {
        heading: "The Core Skills",
        paragraphs: [
          "Learn to recognize distress signals like rapid breathing, pale gums, and lethargy. Practice safe restraint so you don't get bitten by a panicking pet. And memorize your nearest 24-hour emergency vet's number before you need it.",
          "An emergency kit is a must: gauze, bandage tape, antiseptic wipes, a digital thermometer, and a muzzle or soft towel for restraint. Keep it somewhere easy to grab.",
        ],
      },
    ],
    quote: null,
    gallery: [
      { tone: "indigo", emoji: "🧰", caption: "A well-stocked pet first-aid kit" },
      { tone: "sky", emoji: "🩹", caption: "Learning basic bandaging techniques" },
    ],
    commentsCount: 9,
  },
];

export const communityEvents: CommunityEvent[] = [
  {
    id: "summer-adoption-drive",
    title: "Summer Adoption Drive 2026",
    type: "adoption-drive",
    shortDescription:
      "Meet adoptable dogs and cats, enjoy family activities, and find your new best friend at our biggest event of the season.",
    description:
      "Join us for a day of sunshine, wagging tails, and second chances. Our Summer Adoption Drive brings together adoptable animals from across our shelter network with families looking for their next companion. " +
      "The event features adoption counseling, pet-care workshops, microchipping stations, a kids' corner, and plenty of treats — for humans and animals alike. Adoption fees are waived for approved applicants at this event.",
    date: "2026-08-15",
    time: "10:00",
    address: "Riverside Community Park, 100 Park Avenue",
    location: "Riverside Community Park, Hyderabad, Telangana",
    organizer: {
      name: "Sofia Nguyen",
      role: "Community Outreach Lead",
      initials: "SN",
      tone: "rose",
    },
    speakers: [
      { name: "Sofia Nguyen", role: "Event Host", initials: "SN", tone: "rose" },
      { name: "Dr. Elena Vasquez", role: "Pet-Care Workshop", initials: "EV", tone: "sky" },
      { name: "Marcus Bennett", role: "Adoption Counseling", initials: "MB", tone: "amber" },
    ],
    availableSeats: 120,
    totalSeats: 200,
    isFree: true,
    status: "upcoming",
    imageTone: "orange",
    imageEmoji: "🎪",
    photosCount: 4,
    featured: true,
    agenda: [
      { time: "09:00", title: "Volunteer Check-in", description: "Setup and volunteer briefing for the day ahead." },
      { time: "10:00", title: "Event Opens", description: "Meet-and-greet with adoptable animals begins." },
      { time: "12:00", title: "Pet-Care Workshop", description: "Microchipping, nutrition, and safety essentials." },
      { time: "14:00", title: "Kids' Corner Activities", description: "Fun, safe animal-themed activities for children." },
      { time: "16:00", title: "Adoption Counseling", description: "On-site counseling and same-day adoption processing." },
      { time: "17:00", title: "Wrap-up & Farewells", description: "Final meet-and-greets and event close." },
    ],
    requirements: ["Free to attend", "Families welcome", "Bring ID for on-site adoption"],
  },
  {
    id: "dog-handling-workshop",
    title: "Dog Handling Basics Workshop",
    type: "training-workshop",
    shortDescription:
      "A hands-on workshop teaching safe, gentle handling techniques for new volunteers and dog owners.",
    description:
      "Whether you're a new volunteer or a first-time dog owner, confident handling is the foundation of a safe, happy relationship. This workshop covers reading canine body language, safe approach, leash handling, and restraint basics. " +
      "Taught by certified trainers, the session includes live demonstrations and plenty of practice time with our gentle shelter dogs. No experience needed.",
    date: "2026-08-22",
    time: "14:00",
    address: "PawGuard Training Center, 45 Elm Street",
    location: "PawGuard Training Center, Gachibowli, Hyderabad, Telangana",
    organizer: {
      name: "Marcus Bennett",
      role: "Adoption Counselor",
      initials: "MB",
      tone: "amber",
    },
    speakers: [
      { name: "Marcus Bennett", role: "Lead Trainer", initials: "MB", tone: "amber" },
      { name: "Amelia Rhodes", role: "Handling Assistant", initials: "AR", tone: "violet" },
    ],
    availableSeats: 18,
    totalSeats: 25,
    isFree: true,
    status: "upcoming",
    imageTone: "amber",
    imageEmoji: "🦮",
    photosCount: 3,
    featured: true,
    agenda: [
      { time: "14:00", title: "Introduction", description: "Welcome and overview of dog body language." },
      { time: "14:30", title: "Reading Canine Signals", description: "Recognizing stress, comfort, and play signals." },
      { time: "15:15", title: "Leash Handling Practice", description: "Hands-on leash skills with shelter dogs." },
      { time: "16:15", title: "Restraint & Safety", description: "Safe restraint techniques and emergency basics." },
      { time: "17:00", title: "Q&A and Wrap-up", description: "Open questions and next steps for volunteers." },
    ],
    requirements: ["No experience required", "Closed-toe shoes", "Minimum age 14"],
  },
  {
    id: "trap-neuter-return-training",
    title: "Trap-Neuter-Return (TNR) Training",
    type: "education",
    shortDescription:
      "Learn how humane TNR programs help community cats, and how you can support colonies in your area.",
    description:
      "Community cat colonies deserve humane, effective management. This training session explains the trap-neuter-return process step by step — from identifying colonies and setting traps to recovery care and ongoing colony monitoring. " +
      "Participants will leave ready to support our TNR program, whether that's hands-on trapping, transport, or colony caretaking.",
    date: "2026-09-05",
    time: "09:00",
    address: "PawGuard Community Hall, 45 Elm Street",
    location: "PawGuard Community Hall, Gachibowli, Hyderabad, Telangana",
    organizer: {
      name: "Dr. Elena Vasquez",
      role: "Rescue Coordinator",
      initials: "EV",
      tone: "sky",
    },
    speakers: [
      { name: "Dr. Elena Vasquez", role: "Program Lead", initials: "EV", tone: "sky" },
      { name: "Sofia Nguyen", role: "TNR Coordinator", initials: "SN", tone: "rose" },
    ],
    availableSeats: 30,
    totalSeats: 30,
    isFree: true,
    status: "upcoming",
    imageTone: "sky",
    imageEmoji: "🐈",
    photosCount: 3,
    featured: false,
    agenda: [
      { time: "09:00", title: "Welcome", description: "Introductions and program overview." },
      { time: "09:30", title: "The TNR Model", description: "Why TNR works and how it helps cats and communities." },
      { time: "11:00", title: "Trapping Basics", description: "Trap setup, baiting, and humane handling." },
      { time: "12:30", title: "Recovery & Care", description: "Post-surgery recovery and colony monitoring." },
      { time: "14:00", title: "Getting Involved", description: "Signing up for hands-on and support roles." },
    ],
    requirements: ["Free to attend", "Lunch provided", "Minimum age 18"],
  },
  {
    id: "paws-in-the-park-cleanup",
    title: "Paws in the Park: Community Cleanup",
    type: "community-cleanup",
    shortDescription:
      "Help us keep our community parks clean and safe for people and animals at this family-friendly cleanup day.",
    description:
      "Litter isn't just unsightly — it can be dangerous for wildlife and community animals. Join fellow animal lovers for a rewarding morning cleaning up one of our favorite parks. " +
      "Gloves, bags, and refreshments are provided. Bring the whole family; kids aged 8+ can volunteer with a parent.",
    date: "2026-09-12",
    time: "08:00",
    address: "Oakwood Park, 220 Oakwood Lane",
    location: "KBR National Park, Hyderabad, Telangana",
    organizer: {
      name: "Amelia Rhodes",
      role: "Volunteer & Advocate",
      initials: "AR",
      tone: "violet",
    },
    speakers: [
      { name: "Amelia Rhodes", role: "Event Lead", initials: "AR", tone: "violet" },
    ],
    availableSeats: 45,
    totalSeats: 60,
    isFree: true,
    status: "upcoming",
    imageTone: "teal",
    imageEmoji: "🧹",
    photosCount: 2,
    featured: false,
    agenda: [
      { time: "08:00", title: "Check-in & Supplies", description: "Pick up gloves, bags, and route maps." },
      { time: "08:30", title: "Cleanup Begins", description: "Teams spread across the park zones." },
      { time: "10:30", title: "Sorting & Refreshments", description: "Recycle sorting and snacks." },
      { time: "11:00", title: "Wrap-up", description: "Results recap and group photo." },
    ],
    requirements: ["All ages welcome", "Gloves and bags provided", "Wear closed-toe shoes"],
  },
  {
    id: "pet-food-drive-benefit",
    title: "Pet Food Drive & Community Benefit",
    type: "fundraiser",
    shortDescription:
      "A food drive and family-friendly fundraiser to stock our pantry for shelter and community animals this fall.",
    description:
      "As seasons change, so does demand on our pet food pantry. This benefit event combines a friendly food drive competition with live music, pet-friendly activities, and a bake sale to fill our shelves. " +
      "Bring a bag of pet food, make a donation, or just come for the fun — every contribution keeps bellies full through the colder months.",
    date: "2026-09-19",
    time: "11:00",
    address: "PawGuard Community Hall, 45 Elm Street",
    location: "PawGuard Community Hall, Gachibowli, Hyderabad, Telangana",
    organizer: {
      name: "Sofia Nguyen",
      role: "Community Outreach Lead",
      initials: "SN",
      tone: "rose",
    },
    speakers: [
      { name: "Sofia Nguyen", role: "Event Host", initials: "SN", tone: "rose" },
      { name: "Dr. Elena Vasquez", role: "Pantry Program Lead", initials: "EV", tone: "sky" },
    ],
    availableSeats: 0,
    totalSeats: 150,
    isFree: true,
    status: "upcoming",
    imageTone: "rose",
    imageEmoji: "🍖",
    photosCount: 3,
    featured: false,
    agenda: [
      { time: "11:00", title: "Doors Open", description: "Music, bake sale, and food drive kickoff." },
      { time: "12:00", title: "Pet Parade", description: "A friendly parade of adoptable pets." },
      { time: "14:00", title: "Pantry Highlights", description: "See how donations stock our community pantry." },
      { time: "16:00", title: "Wrap-up", description: "Totals announced and thank-yous." },
    ],
    requirements: ["Free to attend", "Pet food donations welcome", "Pet-friendly event"],
  },
  {
    id: "spring-community-education-fair",
    title: "Spring Community Education Fair",
    type: "education",
    shortDescription:
      "A past favorite — workshops, demos, and resources to help every pet parent in our community.",
    description:
      "Our Spring Education Fair brought together local vets, trainers, and welfare experts for a day of free workshops on pet care, nutrition, safety, and responsible ownership. Hundreds of families joined us.",
    date: "2026-05-16",
    time: "10:00",
    address: "Riverside Community Park, 100 Park Avenue",
    location: "Riverside Community Park, Hyderabad, Telangana",
    organizer: {
      name: "Sofia Nguyen",
      role: "Community Outreach Lead",
      initials: "SN",
      tone: "rose",
    },
    speakers: [
      { name: "Dr. Elena Vasquez", role: "Workshop Host", initials: "EV", tone: "sky" },
      { name: "Marcus Bennett", role: "Adoption Info", initials: "MB", tone: "amber" },
    ],
    availableSeats: 0,
    totalSeats: 250,
    isFree: true,
    status: "past",
    imageTone: "indigo",
    imageEmoji: "📚",
    photosCount: 3,
    featured: false,
    agenda: [
      { time: "10:00", title: "Fair Opens", description: "Vendor booths and resource tables open." },
      { time: "11:00", title: "Nutrition Workshop", description: "Feeding right at every life stage." },
      { time: "13:00", title: "Safety Demo", description: "Pet first aid and emergency response." },
      { time: "15:00", title: "Q&A Panel", description: "Local experts answer community questions." },
    ],
    requirements: ["Free to attend", "Family friendly"],
  },
];

export const volunteerOpportunities: VolunteerOpportunity[] = [
  {
    id: "shelter-animal-care",
    title: "Shelter Animal Care",
    description:
      "Help feed, groom, exercise, and socialize the animals at our shelter. The most hands-on role for animal lovers.",
    commitment: "4–8 hrs / week",
    skills: ["Animal Handling", "Dog Walking", "Patience"],
    locations: ["Hyderabad, Telangana", "Secunderabad, Telangana"],
    openings: 12,
    icon: "PawPrint",
    tone: "amber",
    emoji: "🐕",
  },
  {
    id: "adoption-event-support",
    title: "Adoption Event Support",
    description:
      "Set up adoption events, greet families, and help match animals with their future homes. Perfect for friendly people.",
    commitment: "Weekends",
    skills: ["Communication", "Customer Service", "Enthusiasm"],
    locations: ["Hyderabad, Telangana", "Bengaluru, Karnataka"],
    openings: 8,
    icon: "HeartHandshake",
    tone: "rose",
    emoji: "🎪",
  },
  {
    id: "community-outreach",
    title: "Community Outreach",
    description:
      "Represent PawGuard at schools, fairs, and local markets. Share our mission and educate the community.",
    commitment: "2–6 hrs / week",
    skills: ["Public Speaking", "Education", "Networking"],
    locations: ["Remote", "Hyderabad, Telangana"],
    openings: 6,
    icon: "Megaphone",
    tone: "sky",
    emoji: "📣",
  },
  {
    id: "transport-network",
    title: "Transport & Driving",
    description:
      "Drive rescued animals between shelters, vet clinics, and foster homes. A critical lifeline for rescues.",
    commitment: "Flexible",
    skills: ["Driving & Transport", "Reliability"],
    locations: ["Regional", "Remote"],
    openings: 5,
    icon: "Truck",
    tone: "teal",
    emoji: "🚐",
  },
  {
    id: "foster-program",
    title: "Foster Program",
    description:
      "Open your home to an animal in need of temporary care, recovery, or socialization until they find forever homes.",
    commitment: "Varies",
    skills: ["Fostering", "Animal Handling", "Space"],
    locations: ["Hyderabad metro area"],
    openings: 10,
    icon: "Home",
    tone: "emerald",
    emoji: "🏡",
  },
  {
    id: "digital-and-marketing",
    title: "Digital & Marketing",
    description:
      "Support our online presence — social media, photography, website content, and fundraising campaigns.",
    commitment: "3–5 hrs / week",
    skills: ["Social Media", "Photography", "Design"],
    locations: ["Remote"],
    openings: 4,
    icon: "MonitorSmartphone",
    tone: "violet",
    emoji: "💻",
  },
];

export const communityPartners: PartnerNGO[] = [
  {
    id: "paws-claws-rescue",
    name: "Paws & Claws Rescue",
    description:
      "A 24/7 rescue network providing emergency response and sheltering for animals across the region.",
    location: "Banjara Hills, Hyderabad, Telangana",
    website: "https://pawsandclaws.org",
    initials: "PC",
    tone: "amber",
    emoji: "🐶",
  },
  {
    id: "happy-tails-shelter",
    name: "Happy Tails Shelter",
    description:
      "A no-kill shelter dedicated to rehabilitation, adoption, and community education since 1998.",
    location: "Jubilee Hills, Hyderabad, Telangana",
    website: "https://happytails.org",
    initials: "HT",
    tone: "sky",
    emoji: "🐱",
  },
  {
    id: "city-farm-animal-sanctuary",
    name: "City Farm Animal Sanctuary",
    description:
      "A rural sanctuary giving rescued farm and companion animals a peaceful forever home.",
    location: "Shamirpet, Medchal, Telangana",
    website: "https://cityfarm.org",
    initials: "CF",
    tone: "teal",
    emoji: "🐰",
  },
  {
    id: "vet-aid-network",
    name: "VetAid Network",
    description:
      "A network of partner clinics offering discounted and pro-bono care for rescued animals.",
    location: "Secunderabad, Hyderabad, Telangana",
    website: "https://vetaid.org",
    initials: "VA",
    tone: "violet",
    emoji: "🩺",
  },
  {
    id: "adopt-first-alliance",
    name: "Adopt First Alliance",
    description:
      "A coalition promoting adoption, responsible breeding, and spay/neuter awareness nationwide.",
    location: "Nationwide",
    website: "https://adoptfirst.org",
    initials: "AF",
    tone: "rose",
    emoji: "🏠",
  },
  {
    id: "fur-friends-humane",
    name: "Fur Friends Humane",
    description:
      "A humane education and community outreach partner running school and neighborhood programs.",
    location: "Gachibowli, Hyderabad, Telangana",
    website: "https://furfriends.org",
    initials: "FF",
    tone: "emerald",
    emoji: "🐾",
  },
];
