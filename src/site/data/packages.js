export const PACKAGES = [
  {
    id: "basic",
    formName: "Basic",
    name: "Basic",
    usd: 110,
    ngn: 159000,
    line: "The full 3-month bootcamp with a cohort.",
    forWho: "You can follow a class timetable and want to learn the skill properly.",
    tag: "The live bootcamp",
    brief: ["3-month live bootcamp", "Industry-led classes", "Student community", "Certificate of completion"],
    includes: [
      "The complete 3-month bootcamp in the program you choose",
      "Live classes led by people who work in the industry",
      "Practical assignments on real datasets and scenarios",
      "The Zion Tech Hub learning community",
      "Certificate of completion",
    ],
  },
  {
    id: "global",
    formName: "Global Talent",
    name: "Global Talent Package",
    usd: 500,
    ngn: 727000,
    line: "The bootcamp, plus a portfolio, CV, LinkedIn profile and job placement support.",
    forWho: "You want to apply for jobs at home and abroad, and need proof of what you can do.",
    tag: "The bootcamp plus job placement support",
    brief: ["Everything in Basic", "Projects for your industry", "Standout portfolio", "Global CV and LinkedIn", "Job placement support"],
    includes: [
      "Everything in Basic",
      "Projects tailored to your industry and interests",
      "A portfolio that shows how you think, not just what you studied",
      "A CV rewritten for global roles",
      "A rebuilt LinkedIn profile",
      "Job placement support",
    ],
  },
  {
    id: "foryou",
    formName: "For You",
    name: "For You",
    usd: 799,
    ngn: 1100000,
    line: "One-to-one training planned around your week.",
    forWho: "Your work or family schedule doesn't fit a general class.",
    tag: "Private one-to-one training",
    brief: ["Your own instructor", "Your schedule", "Your pace"],
    includes: [
      "Private one-to-one training in the program you choose",
      "Sessions booked around your schedule",
      "A learning plan built on your goals and starting level",
      "Pace set by your progress, not by a cohort",
    ],
  },
];
export const fmtNgn = (n) => "₦" + n.toLocaleString("en-US");
export const packageById = (id) => PACKAGES.find((p) => p.id === id);

export const COMPARE = [
  ["How you learn", "Live classes with a cohort", "Live classes with a cohort", "One-to-one sessions"],
  ["Timetable", "Set by the cohort", "Set by the cohort", "Set around you"],
  ["Length", "3 months", "3 months", "Agreed in your plan"],
  ["Industry-led training", "Yes", "Yes", "Yes, private"],
  ["Certificate of completion", "Yes", "Yes", "Yes"],
  ["Projects matched to your industry", "Class projects", "Yes, tailored to you", "Agreed in your plan"],
  ["Portfolio support", "No", "Yes", "Ask us when you enroll"],
  ["CV rewrite", "No", "Yes", "Ask us when you enroll"],
  ["LinkedIn profile rebuild", "No", "Yes", "Ask us when you enroll"],
  ["Job placement support", "No", "Yes", "Ask us when you enroll"],
];

export const PACKAGE_FAQS = [
  ["How much does a Zion Tech Hub program cost?", "Every program is available in three packages. Basic costs $110 (₦159,000), the Global Talent Package costs $500 (₦727,000) and For You costs $799 (₦1,100,000). The price is the same whichever program you choose."],
  ["Can I pay in installments?", "Yes. Message us on WhatsApp or email before you enroll and we'll agree a payment plan with you."],
  ["Do you offer scholarships?", "Yes. Places and dates vary by cohort, so message us to ask what is open now."],
  ["What is the difference between Basic and the Global Talent Package?", "Both include the same 3-month bootcamp and community. The Global Talent Package adds projects tailored to your industry, a finished portfolio, a CV rewritten for global roles, a rebuilt LinkedIn profile and job placement support."],
  ["Who is the For You package for?", "For You is for people who can't fit a general class into their week, such as shift workers, business owners and parents. You learn one-to-one, and we plan the sessions around your schedule."],
  ["Does the Global Talent Package guarantee a job?", "No training provider can control a hiring decision. The package includes job placement support, along with the evidence to apply with: relevant projects, a strong CV and a LinkedIn profile that shows your skills to employers in Nigeria and abroad."],
];
