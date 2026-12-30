// All site copy in one place so the same strings are reused by every route.

export const brand = {
  name: "Iraq Talent",
  tagline: "Business consulting and talent development",
  city: "Baghdad, Iraq",
  email: "hello@iraqtalent.iq",
  phone: "+964 770 000 0000",
  hours: "Sunday to Thursday, 9:00 to 17:00",
};

export const nav = [
  { label: "Business consulting", to: "/consulting", hash: undefined },
  { label: "Talent development", to: "/academy", hash: undefined },
  { label: "Management clinic", to: "/consulting", hash: "clinic" },
  { label: "About", to: "/about", hash: undefined },
  { label: "Contact", to: "/contact", hash: undefined },
] as const;

// Swap these crop files for real Iraq Talent photography when it exists.
// Nothing else in the layout has to change.
export const heroReel = [
  "/assets/hero-1.jpg",
  "/assets/hero-3.jpg",
  "/assets/hero-2.jpg",
  "/assets/hero-5.jpg",
  "/assets/hero-4.jpg",
  "/assets/hero-6.jpg",
  "/assets/hero-7.jpg",
  "/assets/hero-8.jpg",
] as const;

export const paths = [
  {
    n: "01",
    kicker: "For companies",
    title: "Business consulting",
    line: "Find what is holding the business back, fix it with the people who run it, then hold the gain.",
    points: ["Management clinic", "Seven advisory practices", "Six weeks to twelve months"],
    to: "/consulting",
    cta: "See the consulting work",
  },
  {
    n: "02",
    kicker: "For individuals",
    title: "Talent development",
    line: "Start free at foundation level, specialise by assessment, or move into management and leadership.",
    points: ["Level 01 free", "Certification on completion", "Employment introductions"],
    to: "/academy",
    cta: "See the three levels",
  },
] as const;

export const practices = [
  {
    n: "01",
    name: "Management Consulting",
    line: "How the company is organised, measured and run.",
    detail:
      "Structure, decision rights, reporting and the operating rhythm that keeps a business predictable.",
    img: "/assets/svc-1.jpg",
  },
  {
    n: "02",
    name: "Financial Consulting",
    line: "Cash, costing and the numbers owners actually need.",
    detail:
      "Management accounts, unit economics, budgeting and a reporting pack a board can act on.",
    img: "/assets/svc-2.jpg",
  },
  {
    n: "03",
    name: "Investment Advisory",
    line: "Test an opportunity before the money moves.",
    detail:
      "Market sizing, feasibility, partner screening and a documented case for or against the investment.",
    img: "/assets/svc-3.jpg",
  },
  {
    n: "04",
    name: "Marketing Strategy",
    line: "Who you serve, what you say, where you show up.",
    detail:
      "Positioning, offer design, channel plan and the budget split that follows from them.",
    img: "/assets/svc-4.jpg",
  },
  {
    n: "05",
    name: "Sales Development",
    line: "Pipeline, pricing and a team that closes.",
    detail:
      "Territory and target design, pricing discipline, call coaching and a forecast that holds.",
    img: "/assets/svc-5.jpg",
  },
  {
    n: "06",
    name: "Human Resources",
    line: "Roles, pay and performance that hold up.",
    detail:
      "Organisation design, job architecture, salary bands, appraisal and the policies around them.",
    img: "/assets/svc-6.jpg",
  },
  {
    n: "07",
    name: "Legal Advisory",
    line: "Contracts, compliance and company structure.",
    detail:
      "Commercial agreements, licensing, labour compliance and the structure questions that precede growth.",
    img: "/assets/svc-7.jpg",
  },
  {
    n: "08",
    name: "Operations & Supply Chain",
    line: "Procurement, stock, logistics and the cost of delay.",
    detail:
      "Sourcing, inventory policy, warehouse and transport flow, service levels and the working capital tied up in them.",
    img: "/assets/svc-8.jpg",
  },
] as const;

export const clinic = [
  {
    n: "01",
    name: "Business Diagnosis",
    short: "Find the real constraint",
    line: "A structured look at the numbers, the people, the market and the gaps between them.",
    points: ["Commercial and financial review", "Interviews across levels", "Written diagnosis"],
    weeks: "2 to 4 weeks",
  },
  {
    n: "02",
    name: "Solution Implementation & Evaluation",
    short: "Build the fix with your team",
    line: "We build the fix with your team, then measure it against targets agreed in advance.",
    points: ["Prioritised plan", "Owners inside the business", "Milestone reviews"],
    weeks: "3 to 9 months",
  },
  {
    n: "03",
    name: "Optimization & Improvement",
    short: "Make it stick",
    line: "What worked gets standardised. What did not gets changed, and the cycle repeats.",
    points: ["Process documentation", "Manager handover", "Quarterly re-measurement"],
    weeks: "Ongoing",
  },
] as const;

export const levels = [
  {
    n: "01",
    name: "Foundation",
    status: "Free",
    line: "An introduction to the business disciplines, and a way to find the work that fits you.",
    body: "Six evening sessions across the main functions of a company: how money moves, how sales is built, how people are managed. No prior study needed, and no obligation to continue.",
    points: [
      "Open enrolment, no assessment",
      "Taught in Arabic and English",
      "Evening sessions for working people",
      "Certificate of attendance",
    ],
    img: "/assets/lvl-1.jpg",
    cta: "Reserve a place",
  },
  {
    n: "02",
    name: "Specialization",
    status: "Paid",
    line: "Academic and practical training for participants selected on ability and interest.",
    body: "A single discipline, taught to a professional standard by consultants who use it every week. Participants are selected by assessment so the room works at one level.",
    points: [
      "Entry by assessment",
      "Taught by practising consultants",
      "Live client case work",
      "Professional certification on completion",
    ],
    img: "/assets/lvl-2.jpg",
    cta: "Apply for assessment",
  },
  {
    n: "03",
    name: "Management & Leadership",
    status: "Paid",
    line: "For experienced specialists preparing to run teams, budgets and decisions.",
    body: "For people who are already good at the work and are about to be responsible for other people doing it. Entry is independent of level 02.",
    points: [
      "Independent entry, no level 02 required",
      "Case work on live business problems",
      "Coaching through the first quarter",
      "Certification, employment introductions, workplace support",
    ],
    img: "/assets/lvl-3.jpg",
    cta: "Apply to level 03",
  },
] as const;

export const afterLevels = [
  {
    title: "Professional certification",
    line: "A certificate that names the level completed and the competences assessed.",
  },
  {
    title: "Employment introductions",
    line: "Introductions to employers in our consulting network, matched to the specialisation.",
  },
  {
    title: "Workplace support",
    line: "Follow up in the first months of a new role, because that is where the learning gets tested.",
  },
] as const;

export const cities = ["Baghdad", "Erbil", "Basra", "Sulaymaniyah"] as const;

export const facts = [
  {
    v: "94%",
    l: "of employees say they would stay longer with an organisation that invests in their learning",
  },
  {
    v: "2x",
    l: "companies that invest in development are twice as likely to meet their business goals",
  },
  {
    v: "10%+",
    l: "productivity gain is typically reported when teams get consistent, high quality training",
  },
] as const;

export const values = [
  {
    n: "01",
    name: "Diagnosis first",
    line: "We do not sell a programme before we understand the problem. The first deliverable is usually uncomfortable.",
  },
  {
    n: "02",
    name: "Local, practical",
    line: "Advice that survives an Iraqi supply chain, an Iraqi payroll and an Iraqi hiring market.",
  },
  {
    n: "03",
    name: "Capability stays",
    line: "The work is done with your team, not around it, so the improvement outlives the engagement.",
  },
  {
    n: "04",
    name: "Measure it",
    line: "Every stage ends with a number agreed in advance. If it moved, we say so. If it did not, we say that too.",
  },
] as const;

export const marqueeItems = [
  "Management consulting",
  "Financial consulting",
  "Investment advisory",
  "Marketing strategy",
  "Sales development",
  "Human resources",
  "Legal advisory",
  "Foundation level",
  "Specialization level",
  "Management and leadership",
] as const;
