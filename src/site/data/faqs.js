import { PACKAGE_FAQS } from "./packages";
import { COMPANY, SITE } from "./site";
export const GENERAL_FAQS = [
  ["What is Zion Tech Hub?", "Zion Tech Hub is a technology training company and data consultancy based in Port Harcourt, Nigeria. It runs 3-month bootcamps in data analytics, data engineering, data science, AI and cybersecurity, with programs built around specific industries such as healthcare, finance, sales and supply chain."],
  ["Do I need a technical background to join?", "No. The analytics programs start from the basics, and many students arrive from healthcare, finance, sales and other non-technical fields. You need a working computer, a reliable way to join live classes, and time to practise each week."],
  ["Are classes online or in person?", "All classes are live and 100% online, so you can join from anywhere."],
  ["How long is each program?", "Each bootcamp runs for 3 months. If you choose the For You package, the length is agreed in your personal plan."],
  ["When do classes hold?", "Weekday and weekend sessions are available. If neither suits you, the For You package gives you one-to-one sessions planned around your schedule."],
  ["What happens if I miss a class?", "Students have been able to rewatch recorded sessions to catch up. Ask us about recordings for your program before you enroll."],
  ["Will I get a certificate?", "Yes. You receive a Zion Tech Hub certificate of completion when you finish. Employers can check certificates on our verification page."],
  ["Which program should I choose?", "Start with the industry you know. If you work in a hospital, choose Healthcare Data Analytics; in a bank, Financial Data Analytics; in sales, Sales and Marketing Analytics. If you are starting fresh, choose Data Analytics."],
];
// A third item holds links shown under the answer.
export const COMPANY_FAQS = [
  GENERAL_FAQS[0],
  ["Is Zion Tech Hub legit?", `Yes. ${COMPANY.legalName} is a registered Nigerian company (${COMPANY.rc}, registered ${COMPANY.registered}). Godsent Ndoma started it in ${COMPANY.started}, and it has trained more than 2,000 data professionals from over 31 countries. Students rate it ${SITE.google.rating} stars on Google, The Guardian Nigeria and THISDAY have reported on its work, and anyone can check a certificate on our website.`,
    [["Read our Google reviews", SITE.google.url], ["Check a certificate", "/certificates"], ["See the company facts", "/about-us#company-facts"]]],
  ["Can I get a refund?", `Yes. ${COMPANY.refund}`],
];
export const FAQ_GROUPS = [
  ["About Zion Tech Hub", COMPANY_FAQS],
  ["About the training", GENERAL_FAQS.slice(1)],
  ["Packages and prices", PACKAGE_FAQS],
];
