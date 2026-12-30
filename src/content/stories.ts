// Success stories, service detail copy and the talent ranking.
// Kept separate from site.ts so the page copy and the proof layer can be edited
// independently. `ar` is typed as `typeof en`, so both languages stay in sync.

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
  quote: string;
  role: string;
  org: string;
  metric: { v: string; l: string };
};

const enStories = {
  success: {
    eyebrow: "Success stories",
    title: "The same practice, two kinds of result.",
    note: "Accounts from clients and participants, edited for length.",
    tabs: { companies: "For companies", talent: "For talent" },
    companyCta: "See the consulting work",
    talentCta: "See the three levels",
  },
  company: [
    {
      quote:
        "They did not arrive with a framework. They sat in our weekly meeting for three weeks, then showed us why nothing we decided was sticking.",
      role: "Operations director",
      org: "Distribution group",
      metric: { v: "3", l: "Divisions restructured" },
    },
    {
      quote: "We had never seen our own cost per unit. That one number changed how we priced everything.",
      role: "Managing director",
      org: "Food manufacturing",
      metric: { v: "14", l: "Weeks to a costed plan" },
    },
    {
      quote: "The report said no. It saved us from a partnership we would have signed inside a week.",
      role: "Owner",
      org: "Retail group",
      metric: { v: "1", l: "Decision before any spend" },
    },
    {
      quote: "We stopped trying to be everywhere. Sales in the two channels we kept went up.",
      role: "Marketing manager",
      org: "Consumer brand",
      metric: { v: "2", l: "Channels kept, from five" },
    },
    {
      quote: "The forecast became something the board could plan against, not a wish.",
      role: "Sales director",
      org: "Building materials",
      metric: { v: "5", l: "Quarters of forecast accuracy" },
    },
    {
      quote: "For the first time we could explain why one role was paid more than another.",
      role: "HR manager",
      org: "Logistics company",
      metric: { v: "31", l: "Roles redesigned" },
    },
    {
      quote: "The review found three clauses that would have cost us the margin on every shipment.",
      role: "Commercial director",
      org: "Trading company",
      metric: { v: "3", l: "Clauses renegotiated" },
    },
    {
      quote: "Stock was everywhere and nowhere. Now there is a number we can trust on a Monday morning.",
      role: "Supply chain lead",
      org: "Distribution",
      metric: { v: "18%", l: "Working capital released" },
    },
  ],
  talent: [
    {
      quote:
        "I came from a bank job with no idea what I was good at. The assessment was blunt, and it was right.",
      role: "Financial analyst",
      org: "Level 02, specialization",
      metric: { v: "6", l: "Months to a first role" },
    },
    {
      quote:
        "The foundation level cost me nothing and gave me the language to sit in a real business conversation.",
      role: "Administration officer",
      org: "Level 01, foundation",
      metric: { v: "1", l: "Level completed" },
    },
    {
      quote:
        "I was the best engineer on the floor and a bad manager. The case work made that obvious before it cost anyone.",
      role: "Engineering team lead",
      org: "Level 03, leadership",
      metric: { v: "9", l: "Months into the role" },
    },
    {
      quote: "The introduction to an employer was the part nobody else offered.",
      role: "Sales analyst",
      org: "Level 02, specialization",
      metric: { v: "2", l: "Interviews in a month" },
    },
  ],
  cup: {
    title: "The Talent Cup",
    note: "Latest assessment term. Handles are used instead of names.",
    columns: { rank: "Rank", participant: "Participant", discipline: "Discipline", score: "Score", outcome: "Outcome" },
    rows: [
      { handle: "IT-0412", discipline: "Financial analysis", score: 96, outcome: "Placed, level 02" },
      { handle: "IT-0388", discipline: "Sales development", score: 94, outcome: "Placed, level 02" },
      { handle: "IT-0451", discipline: "Operations", score: 91, outcome: "Level 03 entry" },
      { handle: "IT-0397", discipline: "Marketing", score: 88, outcome: "Placed, level 02" },
      { handle: "IT-0463", discipline: "Human resources", score: 86, outcome: "Level 03 entry" },
      { handle: "IT-0429", discipline: "Legal", score: 84, outcome: "Level 02 entry" },
    ] as Array<{ handle: string; discipline: string; score: number; outcome: string }>,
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
      intro:
        "The commercial contracts, licences and structures that a growing company actually signs.",
      bullets: ["Commercial agreements", "Licensing and labour compliance", "Company structure"],
    },
    "operations-supply-chain": {
      intro:
        "Procurement, stock and transport flow, measured in service level and in working capital.",
      bullets: ["Sourcing and supplier terms", "Inventory and warehouse policy", "Transport and service levels"],
    },
  } as Record<string, { intro: string; bullets: string[] }>,
  servicePage: {
    covers: "What this service covers",
    stories: "Success stories",
    back: "All practices",
    cta: "Book a consultation",
    kicker: "Business consulting",
  },
};

const arStories: typeof enStories = {
  success: {
    eyebrow: "قصص نجاح",
    title: "الممارسة نفسها، ونتيجتان مختلفتان.",
    note: "شهادات من عملاء ومشاركين، مختصرة للطول.",
    tabs: { companies: "للشركات", talent: "للكفاءات" },
    companyCta: "اطّلع على العمل الاستشاري",
    talentCta: "اطّلع على المستويات الثلاثة",
  },
  company: [
    {
      quote:
        "لم يصلوا بعرض جاهز. جلسوا في اجتماعنا الأسبوعي ثلاثة أسابيع، ثم أرونا لماذا لا يثبت أي قرار نتخذه.",
      role: "مدير العمليات",
      org: "مجموعة توزيع",
      metric: { v: "٣", l: "أقسام أعيد هيكلتها" },
    },
    {
      quote: "لم نكن نعرف كلفة الوحدة عندنا. هذا الرقم وحده غيّر طريقة تسعيرنا لكل شيء.",
      role: "العضو المنتدب",
      org: "تصنيع غذائي",
      metric: { v: "١٤", l: "أسبوعاً إلى خطة مكلفة" },
    },
    {
      quote: "قال التقرير لا. وأنقذنا من شراكة كنا سنوقّعها في أسبوع.",
      role: "المالك",
      org: "مجموعة تجزئة",
      metric: { v: "١", l: "قرار قبل أي إنفاق" },
    },
    {
      quote: "توقفنا عن محاولة الحضور في كل مكان. ومبيعات القناتين اللتين أبقيناهما ارتفعت.",
      role: "مدير التسويق",
      org: "علامة استهلاكية",
      metric: { v: "٢", l: "قناتان بقيتا من خمس" },
    },
    {
      quote: "أصبحت التوقعات شيئاً يخطط عليه مجلس الإدارة، لا أمنية.",
      role: "مدير المبيعات",
      org: "مواد بناء",
      metric: { v: "٥", l: "أرباع من دقة التوقعات" },
    },
    {
      quote: "لأول مرة استطعنا تفسير لماذا يُدفع لدور أكثر من دور.",
      role: "مديرة الموارد البشرية",
      org: "شركة لوجستيات",
      metric: { v: "٣١", l: "دوراً أعيد تصميمه" },
    },
    {
      quote: "وجدت المراجعة ثلاثة بنود كانت ستأكل هامشنا في كل شحنة.",
      role: "المدير التجاري",
      org: "شركة تجارة",
      metric: { v: "٣", l: "بنود أعيد التفاوض عليها" },
    },
    {
      quote: "كان المخزون في كل مكان ولا مكان. الآن هناك رقم نثق به صباح الاثنين.",
      role: "مسؤول سلسلة الإمداد",
      org: "توزيع",
      metric: { v: "١٨٪", l: "رأس مال عامل محرَّر" },
    },
  ],
  talent: [
    {
      quote:
        "جئت من وظيفة مصرفية ولا أعرف ما أجيده. كان التقييم صريحاً، وكان محقاً.",
      role: "محلل مالي",
      org: "المستوى الثاني، التخصص",
      metric: { v: "٦", l: "أشهر إلى أول وظيفة" },
    },
    {
      quote:
        "المستوى التأسيسي لم يكلفني شيئاً، وأعطاني اللغة التي أشارك بها في حديث عمل حقيقي.",
      role: "موظفة إدارية",
      org: "المستوى الأول، التأسيس",
      metric: { v: "١", l: "مستوى مكتمل" },
    },
    {
      quote:
        "كنت أفضل مهندس في الصالة ومديراً سيئاً. حالات العمل أظهرت ذلك قبل أن يكلف أحداً شيئاً.",
      role: "قائد فريق هندسي",
      org: "المستوى الثالث، القيادة",
      metric: { v: "٩", l: "أشهر في الدور" },
    },
    {
      quote: "التعريف بصاحب عمل كان الجزء الذي لم يقدمه أحد غيرهم.",
      role: "محلل مبيعات",
      org: "المستوى الثاني، التخصص",
      metric: { v: "٢", l: "مقابلتان في شهر" },
    },
  ],
  cup: {
    title: "كأس الكفاءات",
    note: "أحدث دورة تقييم. تُستخدم رموز بدل الأسماء.",
    columns: { rank: "الترتيب", participant: "المشارك", discipline: "التخصص", score: "الدرجة", outcome: "النتيجة" },
    rows: [
      { handle: "IT-0412", discipline: "التحليل المالي", score: 96, outcome: "توظيف، المستوى ٢" },
      { handle: "IT-0388", discipline: "تطوير المبيعات", score: 94, outcome: "توظيف، المستوى ٢" },
      { handle: "IT-0451", discipline: "العمليات", score: 91, outcome: "دخول المستوى ٣" },
      { handle: "IT-0397", discipline: "التسويق", score: 88, outcome: "توظيف، المستوى ٢" },
      { handle: "IT-0463", discipline: "الموارد البشرية", score: 86, outcome: "دخول المستوى ٣" },
      { handle: "IT-0429", discipline: "القانونية", score: 84, outcome: "دخول المستوى ٢" },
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
  },
};

export const storiesCopy = { en: enStories, ar: arStories };
export type StoriesCopy = typeof enStories;
