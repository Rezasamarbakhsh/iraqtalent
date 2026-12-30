// Success stories, service detail copy and the monthly talent ranking.
// Kept separate from site.ts so the proof layer can be edited independently.
// `ar` is typed as `typeof en`, so both languages stay in step.

export const SERVICE_SLUGS = [
  "management-consulting",
  "financial-consulting",
  "investment-advisory",
  "marketing-strategy",
  "sales-development",
  "human-resources",
  "legal-advisory",
  "operations-supply-chain",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export type Story = {
  /** A photo can be dropped in later; until then the initials are drawn. */
  avatar?: string;
  name: string;
  role: string;
  company: string;
  /** Two letters used in the company chip. */
  mark: string;
  problem: string;
  result: string;
  metric: { v: string; l: string };
};

export type RankingRow = {
  avatar?: string;
  handle: string;
  name: string;
  discipline: string;
  score: number;
  company: string;
  mark: string;
  role: string;
};

const enStories = {
  success: {
    eyebrow: "Success stories",
    title: "What was broken, and what changed.",
    note: "Client and participant accounts, shared with permission and edited for length.",
    tabs: { companies: "For companies", talent: "For talent" },
    labels: { problem: "The problem", result: "What changed" },
    companyCta: "See the consulting work",
    talentCta: "See the three levels",
  },
  company: [
    {
      name: "Omar Al-Jubouri",
      role: "Operations director",
      company: "Rafidain Foods",
      mark: "RF",
      problem: "Seven product lines, no single view of margin, and a weekly meeting where nothing was decided.",
      result: "One margin pack for the whole group, and decision rights written down per division.",
      metric: { v: "3", l: "Divisions restructured" },
    },
    {
      name: "Sara Al-Obaidi",
      role: "Finance director",
      company: "Tigris Industrial",
      mark: "TI",
      problem: "Cost per unit had never been rebuilt since the plant opened, so every price was a guess.",
      result: "A costed model per line, and a price list that finally followed it.",
      metric: { v: "14", l: "Weeks to a costed plan" },
    },
    {
      name: "Hassan Al-Karim",
      role: "Owner",
      company: "Babylon Retail",
      mark: "BR",
      problem: "A partnership offer with a deadline, and no way to test the numbers behind it.",
      result: "A feasibility file and a documented no. The deal was declined inside a week.",
      metric: { v: "1", l: "Decision before any spend" },
    },
    {
      name: "Layla Al-Rashid",
      role: "Marketing manager",
      company: "Mesopotamia Home",
      mark: "MH",
      problem: "Budget spread across five channels, with no clear buyer in any of them.",
      result: "Positioning work first, then two channels kept and funded properly.",
      metric: { v: "2", l: "Channels kept, from five" },
    },
    {
      name: "Yasir Al-Dulaimi",
      role: "Sales director",
      company: "Nineveh Building Materials",
      mark: "NB",
      problem: "A pipeline nobody could forecast, and discounts given at the last minute to close.",
      result: "Territory and pricing rules, plus a forecast the board now plans against.",
      metric: { v: "5", l: "Quarters of forecast accuracy" },
    },
    {
      name: "Noor Al-Haddad",
      role: "HR manager",
      company: "Basra Logistics",
      mark: "BL",
      problem: "Salaries set by negotiation, and no way to explain why one role earned more than another.",
      result: "Job architecture and published salary bands, with appraisal built on top of them.",
      metric: { v: "31", l: "Roles redesigned" },
    },
    {
      name: "Ali Al-Tamimi",
      role: "Commercial director",
      company: "Sumer Trading",
      mark: "ST",
      problem: "Contracts signed quickly, with margin exposed on every shipment.",
      result: "Three clauses renegotiated and one standard template in use since.",
      metric: { v: "3", l: "Clauses renegotiated" },
    },
    {
      name: "Rania Al-Bayati",
      role: "Supply chain lead",
      company: "Zagros Distribution",
      mark: "ZD",
      problem: "Stock in three warehouses and no number anyone trusted on a Monday morning.",
      result: "Inventory policy and a single weekly stock position that holds.",
      metric: { v: "18%", l: "Working capital released" },
    },
  ] as Story[],
  talent: [
    {
      name: "Maryam Al-Saadi",
      role: "Financial analyst",
      company: "Rafidain Foods",
      mark: "RF",
      problem: "Came from a bank job with no direction and no idea which discipline fitted.",
      result: "Level 02 completed, then an introduction to a finance team hiring locally.",
      metric: { v: "6", l: "Months to a first role" },
    },
    {
      name: "Ahmed Al-Zubaidi",
      role: "Operations officer",
      company: "Basra Logistics",
      mark: "BL",
      problem: "No business vocabulary, so decisions were made in meetings they could not follow.",
      result: "Foundation level completed, then level 02 entry by assessment.",
      metric: { v: "1", l: "Level completed" },
    },
    {
      name: "Zainab Al-Moussawi",
      role: "Team lead, engineering",
      company: "Tigris Industrial",
      mark: "TI",
      problem: "A strong engineer promoted to manage people, with no training for the job.",
      result: "Level 03 case work before the first appraisal round they had to run.",
      metric: { v: "9", l: "Months into the role" },
    },
    {
      name: "Karrar Al-Amidi",
      role: "Sales analyst",
      company: "Sumer Trading",
      mark: "ST",
      problem: "Qualified, but invisible to employers outside their own city.",
      result: "Level 02 plus three employer introductions in a single month.",
      metric: { v: "2", l: "Interviews in a month" },
    },
  ] as Story[],
  ranking: {
    eyebrow: "Monthly ranking",
    title: "Talents of the month",
    note: "Scored on the latest assessment term. Handles are used publicly, names here with consent.",
    columns: { rank: "Rank", discipline: "Discipline", score: "Score" },
    placement: "Placement",
    scoreLabel: "Assessment score",
    rows: [
      {
        handle: "IT-0412",
        name: "Maryam Al-Saadi",
        discipline: "Financial analysis",
        score: 96,
        company: "Rafidain Foods",
        mark: "RF",
        role: "Financial analyst",
      },
      {
        handle: "IT-0388",
        name: "Karrar Al-Amidi",
        discipline: "Sales development",
        score: 94,
        company: "Sumer Trading",
        mark: "ST",
        role: "Sales analyst",
      },
      {
        handle: "IT-0451",
        name: "Zainab Al-Moussawi",
        discipline: "Operations",
        score: 91,
        company: "Tigris Industrial",
        mark: "TI",
        role: "Team lead",
      },
    ] as RankingRow[],
  },
  service: {
    "management-consulting": {
      intro:
        "We look at how decisions are actually made, then rebuild the structure, the reporting and the meeting rhythm around them.",
      bullets: ["Organisation and decision rights", "Management reporting pack", "Operating cadence and KPIs"],
    },
    "financial-consulting": {
      intro:
        "Cash, costing and reporting rebuilt so an owner can see the business without waiting for year end.",
      bullets: ["Management accounts", "Unit costing and pricing", "Rolling budget and forecast"],
    },
    "investment-advisory": {
      intro:
        "A documented view of an opportunity before capital moves, including the reasons not to proceed.",
      bullets: ["Market sizing", "Feasibility and financial model", "Partner and licence screening"],
    },
    "marketing-strategy": {
      intro:
        "Positioning first, then the channels and the budget that follow from it, not the other way round.",
      bullets: ["Positioning and offer design", "Channel plan", "Budget split and measurement"],
    },
    "sales-development": {
      intro:
        "A pipeline that can be forecast, a price that holds, and a team coached on the calls that decide deals.",
      bullets: ["Territory and target design", "Pricing discipline", "Call coaching and forecasting"],
    },
    "human-resources": {
      intro:
        "Roles, pay and appraisal built to survive a growing headcount and a labour market that keeps moving.",
      bullets: ["Job architecture and salary bands", "Appraisal and performance", "Policies and compliance"],
    },
    "legal-advisory": {
      intro: "The commercial contracts, licences and structures that a growing company actually signs.",
      bullets: ["Commercial agreements", "Licensing and labour compliance", "Company structure"],
    },
    "operations-supply-chain": {
      intro: "Procurement, stock and transport flow, measured in service level and in working capital.",
      bullets: ["Sourcing and supplier terms", "Inventory and warehouse policy", "Transport and service levels"],
    },
  } as Record<string, { intro: string; bullets: string[] }>,
  servicePage: {
    covers: "What this service covers",
    stories: "Success stories",
    back: "All practices",
    cta: "Book a consultation",
    kicker: "Business consulting",
    clinicTitle: "How it runs",
  },
};

const arStories: typeof enStories = {
  success: {
    eyebrow: "قصص نجاح",
    title: "ما كان معطّلاً، وما تغيّر.",
    note: "شهادات عملاء ومشاركين، بموافقتهم ومختصرة للطول.",
    tabs: { companies: "للشركات", talent: "للكفاءات" },
    labels: { problem: "المشكلة", result: "ما تغيّر" },
    companyCta: "اطّلع على العمل الاستشاري",
    talentCta: "اطّلع على المستويات الثلاثة",
  },
  company: [
    {
      name: "عمر الجبوري",
      role: "مدير العمليات",
      company: "الرافدين للأغذية",
      mark: "RF",
      problem: "سبعة خطوط منتجات، ولا رؤية واحدة للهامش، واجتماع أسبوعي لا يُحسم فيه قرار.",
      result: "حزمة هوامش واحدة للمجموعة، وصلاحيات قرار مكتوبة لكل قسم.",
      metric: { v: "٣", l: "أقسام أعيد هيكلتها" },
    },
    {
      name: "سارة العبيدي",
      role: "مديرة الشؤون المالية",
      company: "دجلة الصناعية",
      mark: "TI",
      problem: "كلفة الوحدة لم تُعَد منذ افتتاح المعمل، فكان كل سعر تخميناً.",
      result: "نموذج مكلف لكل خط، وقائمة أسعار تبعت الأرقام أخيراً.",
      metric: { v: "١٤", l: "أسبوعاً إلى خطة مكلفة" },
    },
    {
      name: "حسن الكريم",
      role: "المالك",
      company: "بابل للتجزئة",
      mark: "BR",
      problem: "عرض شراكة بمهلة ضيقة، ولا طريقة لاختبار أرقامه.",
      result: "ملف جدوى وقرار مكتوب بالرفض. سُحب العرض خلال أسبوع.",
      metric: { v: "١", l: "قرار قبل أي إنفاق" },
    },
    {
      name: "ليلى الراشد",
      role: "مديرة التسويق",
      company: "ما بين النهرين للمنازل",
      mark: "MH",
      problem: "ميزانية موزّعة على خمس قنوات دون مشترٍ واضح في أي منها.",
      result: "عمل على التموضع أولاً، ثم قناتان بقيتا وحصلتا على تمويل كافٍ.",
      metric: { v: "٢", l: "قناتان بقيتا من خمس" },
    },
    {
      name: "ياسر الدليمي",
      role: "مدير المبيعات",
      company: "نينوى لمواد البناء",
      mark: "NB",
      problem: "خط صفقات لا يمكن توقّعه، وخصومات تُمنح في اللحظة الأخيرة للإغلاق.",
      result: "قواعد للمناطق والتسعير، وتوقّع يخطط عليه مجلس الإدارة الآن.",
      metric: { v: "٥", l: "أرباع من دقة التوقعات" },
    },
    {
      name: "نور الحداد",
      role: "مديرة الموارد البشرية",
      company: "البصرة للوجستيات",
      mark: "BL",
      problem: "رواتب تُحدَّد بالتفاوض، ولا تفسير لسبب تفاوت دور عن آخر.",
      result: "بناء أدوار ونطاقات رواتب معلنة، وتقييم مبني عليها.",
      metric: { v: "٣١", l: "دوراً أعيد تصميمه" },
    },
    {
      name: "علي التميمي",
      role: "المدير التجاري",
      company: "سومر للتجارة",
      mark: "ST",
      problem: "عقود تُوقَّع بسرعة، والهامش مكشوف في كل شحنة.",
      result: "إعادة التفاوض على ثلاثة بنود، وقالب واحد معتمد منذ ذلك الحين.",
      metric: { v: "٣", l: "بنود أعيد التفاوض عليها" },
    },
    {
      name: "رانية البياتي",
      role: "مسؤولة سلسلة الإمداد",
      company: "زاغروس للتوزيع",
      mark: "ZD",
      problem: "مخزون في ثلاثة مخازن، ولا رقم يثق به أحد صباح الاثنين.",
      result: "سياسة مخزون وموقف أسبوعي واحد يصمد.",
      metric: { v: "١٨٪", l: "رأس مال عامل محرَّر" },
    },
  ] as Story[],
  talent: [
    {
      name: "مريم السعدي",
      role: "محللة مالية",
      company: "الرافدين للأغذية",
      mark: "RF",
      problem: "جاءت من وظيفة مصرفية بلا وجهة، ولا تعرف أي تخصص يناسبها.",
      result: "أتمّت المستوى الثاني، ثم عُرّفت على فريق مالي يوظّف محلياً.",
      metric: { v: "٦", l: "أشهر إلى أول وظيفة" },
    },
    {
      name: "أحمد الزبيدي",
      role: "مسؤول عمليات",
      company: "البصرة للوجستيات",
      mark: "BL",
      problem: "بلا مفردات عمل، فكانت القرارات تُتخذ في اجتماعات لا يستطيع متابعتها.",
      result: "أتمّ المستوى التأسيسي، ثم دخل المستوى الثاني بالتقييم.",
      metric: { v: "١", l: "مستوى مكتمل" },
    },
    {
      name: "زينب الموسوي",
      role: "قائدة فريق هندسي",
      company: "دجلة الصناعية",
      mark: "TI",
      problem: "مهندسة قوية رُفّعت لإدارة أشخاص دون أي تدريب على ذلك.",
      result: "حالات المستوى الثالث قبل أول دورة تقييم كان عليها إدارتها.",
      metric: { v: "٩", l: "أشهر في الدور" },
    },
    {
      name: "كرار العميدي",
      role: "محلل مبيعات",
      company: "سومر للتجارة",
      mark: "ST",
      problem: "مؤهّل، لكنه غير مرئي لأصحاب العمل خارج مدينته.",
      result: "المستوى الثاني وثلاثة تعريفات بأصحاب عمل في شهر واحد.",
      metric: { v: "٢", l: "مقابلتان في شهر" },
    },
  ] as Story[],
  ranking: {
    eyebrow: "ترتيب شهري",
    title: "كفاءات الشهر",
    note: "تُحتسب الدرجات على أحدث دورة تقييم. تُنشر الرموز علناً والأسماء بموافقة أصحابها.",
    columns: { rank: "الترتيب", discipline: "التخصص", score: "الدرجة" },
    placement: "التوظيف",
    scoreLabel: "درجة التقييم",
    rows: [
      {
        handle: "IT-0412",
        name: "مريم السعدي",
        discipline: "التحليل المالي",
        score: 96,
        company: "الرافدين للأغذية",
        mark: "RF",
        role: "محللة مالية",
      },
      {
        handle: "IT-0388",
        name: "كرار العميدي",
        discipline: "تطوير المبيعات",
        score: 94,
        company: "سومر للتجارة",
        mark: "ST",
        role: "محلل مبيعات",
      },
      {
        handle: "IT-0451",
        name: "زينب الموسوي",
        discipline: "العمليات",
        score: 91,
        company: "دجلة الصناعية",
        mark: "TI",
        role: "قائدة فريق",
      },
    ],
  },
  service: {
    "management-consulting": {
      intro: "ننظر كيف تُتخذ القرارات فعلاً، ثم نعيد بناء الهيكل والتقارير وإيقاع الاجتماعات حولها.",
      bullets: ["الهيكل وصلاحيات القرار", "حزمة تقارير إدارية", "إيقاع تشغيلي ومؤشرات"],
    },
    "financial-consulting": {
      intro: "النقد والتكاليف والتقارير، مُعاد بناؤها ليرى المالك شركته دون انتظار نهاية السنة.",
      bullets: ["حسابات إدارية", "كلفة الوحدة والتسعير", "موازنة وتوقعات متجددة"],
    },
    "investment-advisory": {
      intro: "رأي موثّق في الفرصة قبل أن يتحرك رأس المال، بما فيه أسباب عدم المضي.",
      bullets: ["قياس حجم السوق", "دراسة جدوى ونموذج مالي", "فحص الشركاء والتراخيص"],
    },
    "marketing-strategy": {
      intro: "التموضع أولاً، ثم القنوات والميزانية الناتجة عنه، لا العكس.",
      bullets: ["التموضع وتصميم العرض", "خطة القنوات", "توزيع الميزانية والقياس"],
    },
    "sales-development": {
      intro: "خط صفقات قابل للتوقع، وسعر يصمد، وفريق مدرَّب على المكالمات التي تحسم الصفقة.",
      bullets: ["المناطق والأهداف", "الانضباط في التسعير", "تدريب المكالمات والتوقعات"],
    },
    "human-resources": {
      intro: "الأدوار والرواتب والتقييم، مبنية لتصمد أمام نمو عدد الموظفين وسوق عمل متحرك.",
      bullets: ["بناء الأدوار ونطاقات الرواتب", "التقييم والأداء", "السياسات والامتثال"],
    },
    "legal-advisory": {
      intro: "العقود التجارية والتراخيص والهياكل التي توقّعها شركة في طور النمو فعلاً.",
      bullets: ["الاتفاقيات التجارية", "التراخيص والامتثال العمالي", "هيكل الشركة"],
    },
    "operations-supply-chain": {
      intro: "الشراء والمخزون وتدفق النقل، تُقاس بمستوى الخدمة ورأس المال العامل.",
      bullets: ["التوريد وشروط الموردين", "سياسة المخزون والمخازن", "النقل ومستويات الخدمة"],
    },
  },
  servicePage: {
    covers: "ما تشمله هذه الخدمة",
    stories: "قصص نجاح",
    back: "كل الممارسات",
    cta: "احجز استشارة",
    kicker: "الاستشارات الإدارية",
    clinicTitle: "كيف تسير",
  },
};

export const storiesCopy = { en: enStories, ar: arStories };
export type StoriesCopy = typeof enStories;

/** Placeholder portraits. Swap for real photography at the same paths. */
export const AVATARS: Record<"company" | "talent", string[]> = {
  company: [
    "/assets/people/person-01.jpg",
    "/assets/people/person-02.jpg",
    "/assets/people/person-03.jpg",
    "/assets/people/person-04.jpg",
    "/assets/people/person-05.jpg",
    "/assets/people/person-06.jpg",
    "/assets/people/person-07.jpg",
    "/assets/people/person-08.jpg",
  ],
  talent: [
    "/assets/people/person-09.jpg",
    "/assets/people/person-10.jpg",
    "/assets/people/person-11.jpg",
    "/assets/people/person-12.jpg",
  ],
};

/** The monthly ranking reuses the participant portraits. */
export const RANKING_AVATARS: Record<string, string> = {
  "IT-0412": "/assets/people/person-09.jpg",
  "IT-0388": "/assets/people/person-12.jpg",
  "IT-0451": "/assets/people/person-11.jpg",
};

export function storyAvatar(kind: "company" | "talent", index: number, override?: string): string {
  if (override) return override;
  const list = AVATARS[kind];
  return list[index % list.length];
}
