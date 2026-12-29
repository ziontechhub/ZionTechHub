// Original articles. Body uses a small Markdown subset: ##, ###, lists, links, bold.
export const ARTICLES = [
  {
    slug: "how-to-become-a-data-analyst-in-nigeria",
    title: "How to become a data analyst in Nigeria: a practical plan",
    metaTitle: "How to Become a Data Analyst in Nigeria",
    desc: "A step-by-step plan for becoming a data analyst in Nigeria: what to learn first, how long it takes, which projects to build and how to apply for roles.",
    category: "Data Analytics", date: "2026-12-28", program: "data-analytics",
    takeaways: ["Learn in this order: spreadsheets, SQL, a dashboard tool, then basic statistics.", "Three relevant projects beat ten copied tutorials.", "The industry you already know is your biggest advantage."],
    body: `To become a data analyst in Nigeria, learn Excel, SQL and one dashboard tool, build two or three projects from an industry you understand, and apply with a CV that shows results. With steady weekly practice, three months is enough to build the foundation. Finding the first role takes longer for most people, so plan for both.

## What does a data analyst do all day?

An analyst helps other people decide. A typical week includes cleaning a file that arrived in poor shape, writing a few queries, updating a dashboard, and explaining to a manager why a number moved. The explaining matters as much as the numbers.

## Which skills should you learn first?

Learn in the order you will use them.

- **Spreadsheets.** Sorting, filtering, lookups and pivot tables. Many offices still run on Excel, so this is useful from your first week.
- **SQL.** The language for asking databases questions. It is the skill that separates analysts from people who are good with Excel.
- **A dashboard tool.** Power BI or Tableau. Pick one. Moving to the other later is easy.
- **Basic statistics.** Averages, spread, comparison and chance. You need judgement more than formulas.

Python is useful, but it can wait. Beginners often start with it, get stuck, and never reach the skills that would have made them employable.

## How long does it take?

Three months of structured study is realistic for the foundation, if you practise between classes. A month-by-month plan could look like this:

- **Month one:** Excel and clear analytical questions.
- **Month two:** SQL and your first dashboard.
- **Month three:** statistics, one complete project, and practice presenting it.

## What should your projects look like?

Choose problems a Nigerian employer would recognise. A sales report for a supermarket with four branches is more convincing than another analysis of the Titanic passengers. For each project, write down:

- the question you set out to answer
- where the data came from and what was wrong with it
- what you found
- what you would do next if you ran the business

Our guide to [portfolio projects by industry](/blog/data-analytics-portfolio-projects-by-industry) has ideas for healthcare, finance, sales and supply chain.

## Do you need a degree in computer science?

No. Analysts come from nursing, accounting, geography, banking and teaching. Employers need people who understand the business as well as the tools. If you have spent five years in a pharmacy, you know what a stock-out looks like, and a computer science graduate probably doesn't.

## Is there demand for data skills?

Yes, worldwide. The World Economic Forum surveyed more than 1,000 large employers for its Future of Jobs Report 2025 and found that big data specialists are among the fastest-growing roles by percentage through 2030. Growth does not mean entry-level jobs are easy to get. It means the skill is worth having, and that proof of the skill is what sets you apart.

## How do you get the first role?

Start where you are known. Offer to improve a report at your current job, a church, a school or a relative's shop. Publish the result with private details removed. Then apply for analyst, reporting and operations roles, not only jobs with "data analyst" in the title.

If you want a guided route, our [data analytics program](/data-analytics) follows this order in a live 3-month bootcamp.`,
    sources: [["World Economic Forum, Future of Jobs Report 2025", "https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/"]],
  },
  {
    slug: "healthcare-data-analytics-for-health-workers",
    title: "Healthcare data analytics: a guide for nurses, doctors and pharmacists",
    metaTitle: "Healthcare Data Analytics for Health Workers",
    desc: "What healthcare data analytics is, the problems it solves in clinics and hospitals, the skills health workers need, and how to protect patient privacy.",
    category: "Healthcare Data Analytics", date: "2026-12-28", program: "healthcare-data-analytics",
    takeaways: ["Clinical knowledge is hard to teach, and you already have it.", "Start with operational questions such as waiting time and stock.", "Health data is sensitive personal data under Nigerian law, so privacy comes first."],
    body: `Healthcare data analytics is the use of clinical, operational and public-health data to improve care and run services better. For health workers, it is also a career route that rewards experience on the ward, because someone has to know what the records mean.

## What problems does it solve?

Most useful projects start with a question people already ask at handover or in a staff meeting.

- Why is the outpatient queue worst on Mondays?
- Which patients come back within 30 days, and what do they have in common?
- Which drugs run out before the next delivery?
- Are we missing follow-up visits for one community more than another?

None of these needs artificial intelligence. They need clean records, a careful count and a clear chart.

## Why do health workers have an advantage?

A dataset might show that a patient had two blood pressure readings one minute apart. A nurse knows the first was probably wrong. An outsider might average them. Small judgements like that decide whether an analysis is right.

One of our students, a Medical Radiography graduate, described studying healthcare analytics as one of her best decisions because it showed her how valuable domain knowledge is.

## Which skills do you need?

- **Excel** to tidy registers and calculate basic indicators.
- **SQL** to query records stored across linked tables, such as patients, visits and prescriptions.
- **Tableau or Power BI** to show managers what is happening without a long report.
- **Health data standards.** You should recognise terms such as EMR, EHR, HL7 and FHIR, which describe how records are stored and exchanged.

## How do you protect patient privacy?

Treat this as part of the job, not an afterthought. The Nigeria Data Protection Act, signed in June 2023, places information about a person's health in the category of sensitive personal data and sets stricter conditions for using it.

In practice:

- never use identifiable patient records for practice or a public portfolio
- remove names, phone numbers, hospital numbers and exact addresses before analysis
- be careful with small groups, because a rare diagnosis in a small town can identify someone
- ask who approved the use of the data, and get the answer in writing

This is general information, not legal advice. Your facility's data protection officer can tell you what applies to you.

## What could a first project look like?

Pick one clinic process and measure it for a month. For example, record arrival time, consultation time and department for each visit, without names. Then answer three questions: when is the wait longest, which step causes it, and what would happen if one staff member moved to a different hour? That is a complete project, and a manager can act on it.

## Which jobs can this lead to?

Look for titles such as healthcare data analyst, clinical data analyst, health informatics officer, and monitoring and evaluation analyst. Hospitals, health insurers, NGOs, research groups and health-technology companies all hire for this work.

Our [healthcare data analytics program](/healthcare-data-analytics) teaches these skills with health data from the first week.`,
    sources: [["Nigeria Data Protection Act 2023, official gazette (NCC)", "https://ncc.gov.ng/media/801/view"], ["KPMG Nigeria, The Nigeria Data Protection Act 2023", "https://kpmg.com/ng/en/home/insights/2023/09/the-nigeria-data-protection-act--2023.html"]],
  },
  {
    slug: "data-analyst-vs-data-engineer-vs-data-scientist",
    title: "Data analyst, data engineer or data scientist: which should you choose?",
    metaTitle: "Data Analyst vs Data Engineer vs Data Scientist",
    desc: "The difference between a data analyst, data engineer and data scientist: daily work, core skills, who each role suits and which one to learn first.",
    category: "Careers", date: "2026-12-28", program: "data-engineering",
    takeaways: ["Analysts explain, engineers build, scientists predict.", "SQL is common to all three, so it is never wasted.", "If you are unsure, start with analysis and move once you know what you enjoy."],
    body: `A data analyst explains what happened and why. A data engineer builds the systems that deliver reliable data. A data scientist uses statistics and machine learning to predict what might happen next. If you are new and undecided, start with analysis, because its skills carry into the other two.

## One company, three jobs

Imagine a pharmacy chain with 20 branches.

- The **data engineer** builds a pipeline that collects sales from every branch each night, checks for missing files and loads them into one warehouse.
- The **data analyst** uses that warehouse to show that malaria drugs sell out in two branches every June, and recommends a new reorder level.
- The **data scientist** builds a model that forecasts demand for each product and branch, then tests whether it beats last year's average.

If the engineer's pipeline fails, the other two have nothing to work with. If nobody explains the result, the first two have wasted their time.

## What does each role need to know?

### Data analyst

Excel, SQL, a dashboard tool such as Power BI or Tableau, basic statistics, and the ability to explain a finding to someone who is busy.

### Data engineer

Strong SQL, Python, database design, Git, scheduling tools such as Apache Airflow, and comfort with the command line. Engineers also think about failure: what happens when a file arrives late, twice or empty?

### Data scientist

Python, statistics, machine learning, experiment design and SQL. Good data scientists also know when a simple average is enough.

## Which one suits you?

**Choose analysis if** you like asking questions, meeting people and making sense of a situation. It is also the friendliest start if you have never written code.

**Choose engineering if** you like building things that run without you, and feel satisfied when a messy process becomes tidy.

**Choose data science if** you enjoy maths and experiments, and can live with models that don't work the first time.

## Can you move between them?

Yes, and many people do. Analysts who get tired of fixing broken data often become engineers. Analysts who want to predict as well as explain often move into data science. SQL travels with you in every direction.

## What about AI engineers?

AI and machine learning engineers sit between data science and software. They take models and make them dependable enough for real users. The World Economic Forum's Future of Jobs Report 2025 lists AI and machine learning specialists beside big data specialists among the fastest-growing roles to 2030.

## Where should you start?

- New to all of it: [Data Analytics](/data-analytics)
- Already an analyst, or you like building: [Data Engineering](/data-engineering)
- Comfortable with maths and code: [Data Science and AI](/data-science-and-ai)
- A developer who wants to work on AI: [AI and Machine Learning Engineering](/ai-ml-engineering)`,
    sources: [["World Economic Forum, Future of Jobs Report 2025", "https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/"]],
  },
  {
    slug: "cybersecurity-careers-for-beginners",
    title: "Starting in cybersecurity: roles, skills and what employers look for",
    metaTitle: "Cybersecurity Careers for Beginners",
    desc: "How to start in cybersecurity without experience: what entry-level roles involve, the skills to learn first, a safe home lab and what hiring managers want.",
    category: "Cybersecurity", date: "2026-12-28", program: "cybersecurity",
    takeaways: ["Most entry-level work is defensive: watching, investigating and reporting.", "Learn networks and operating systems before security tools.", "Written lab reports are the best evidence a beginner can offer."],
    body: `You can start in cybersecurity without experience by learning how networks and operating systems work, practising detection and investigation in a safe lab, and writing up what you find. Most entry-level jobs are defensive. They involve monitoring alerts, investigating odd activity and reporting clearly.

## What do beginners actually do at work?

ISC2, the cybersecurity membership organisation, asked hiring managers what entry-level staff can handle well. Documentation, alert and event management, and reporting were near the top. That is good news if you write clearly and pay attention to detail.

A first-year analyst might:

- review alerts and decide which ones need a closer look
- check whether a reported email is phishing
- confirm that a former employee's access was removed
- write up an incident so the next shift understands it

## Which skills should you learn first?

- **Networks.** What an IP address, port and protocol are, and what normal traffic looks like.
- **Operating systems.** Basic Linux commands, Windows event logs, users and permissions.
- **Common attacks.** Phishing, password attacks, malware and poorly configured systems.
- **Detection.** Reading logs and using a SIEM, a tool that gathers security events in one place.
- **Response.** How to contain a problem without destroying the evidence.

Learn the first two well. Security tools make little sense until you know what they are watching.

## Do you need a degree or a certification?

In ISC2's 2025 study of 929 hiring managers in six countries, managers put hands-on experience and certifications ahead of related education for entry- and junior-level roles. The study did not include Nigeria, so treat it as a guide to global hiring and not a local rule. The message still holds: show that you can do the work.

## How do you practise safely and legally?

Build a small lab on your own computer with free virtual machines. Attack and defend only systems you own or have written permission to test. Testing someone else's website "to help them" can be a crime, even if you find a real problem.

Three lab projects worth writing up:

- capture your own network traffic, then explain ten things you see
- investigate a sample phishing email and list the warning signs
- create an alert for repeated failed logins, then trigger it and record the result

## How long does it take to become useful?

More than half of the managers in the ISC2 study (56%) said an entry-level hire takes four to nine months to work independently. Employers expect to train you. Your task is to show that you learn quickly and can be trusted.

## Which roles should you search for?

Try junior security analyst, SOC analyst, IT security support, and governance, risk and compliance associate. IT support is also a common way in.

Our [cybersecurity program](/cybersecurity) starts with networks and systems, then moves into monitoring, incident response and risk.`,
    sources: [["ISC2, 2025 Cybersecurity Hiring Trends", "https://www.isc2.org/insights/2025/06/cybersecurity-hiring-trends-study"], ["ISC2, Early-career hiring practices", "https://www.isc2.org/insights/2025/06/isc2-research-organizations-must-amend-early-career-hiring-practices"], ["ISC2, Hiring trends: skills deep dive", "https://www.isc2.org/insights/2025/09/cybersecurity-hiring-trends-skills-deep-dive"]],
  },
  {
    slug: "data-analytics-portfolio-projects-by-industry",
    title: "Data analytics portfolio projects for healthcare, finance, sales and supply chain",
    metaTitle: "Data Analytics Portfolio Projects by Industry",
    desc: "Twelve data analytics portfolio project ideas grouped by industry, plus a simple structure for writing them up so employers can see how you think.",
    category: "Careers", date: "2026-12-28", program: "data-analytics",
    takeaways: ["Two or three finished projects are enough.", "Pick the industry you want to work in and stay there.", "Write the recommendation first and the method second."],
    body: `A strong data analytics portfolio has two or three finished projects from the industry you want to work in. Each one should answer a real question, show how you handled messy data and end with a recommendation. Below are twelve ideas, followed by a structure for writing them up.

## Healthcare projects

- **Waiting-time review.** Compare waiting time by hour, day and department, then suggest one staffing change.
- **Missed appointments.** Find which groups miss follow-up visits most often and estimate the effect of a reminder.
- **Drug stock warning.** Flag items likely to run out before the next delivery.

Use synthetic or fully anonymised data. Never publish real patient records.

## Finance projects

- **Cash-flow forecast.** Build best, expected and worst cases for a small business.
- **Late-payment analysis.** Group customers by how they pay and suggest who needs a different credit limit.
- **Unusual transactions.** Write simple rules that flag suspicious activity, then count the false alarms.

## Sales and marketing projects

- **Customer segments.** Group buyers by how recently, how often and how much they buy.
- **Channel comparison.** Work out what a customer costs on each channel, not only what a click costs.
- **Price-change review.** Measure what happened to volume and revenue after a price increase.

## Supply chain projects

- **Reorder plan.** Set reorder points for the 50 items that matter most.
- **Supplier scorecard.** Rank suppliers by delay, quality and price, and explain your weights.
- **Delivery delays.** Find out whether distance, day or driver load best explains late deliveries.

## How should you write up a project?

Busy people read the first five lines. Put the answer there.

- **The recommendation.** "Move one nurse from the afternoon to the 8am shift on Mondays."
- **The evidence.** One chart that makes the case.
- **The question.** What you set out to learn, and for whom.
- **The data.** Its source, size and problems, and what you did about them.
- **The method.** Short and plain. Link to the full query or workbook.
- **The limits.** What you can't conclude, and what you would check next.

The last point is the one most beginners leave out. It is also the one experienced analysts look for.

## What should you avoid?

- Projects copied from a tutorial, with the same data and charts
- Dashboards with twelve visuals and no conclusion
- Claims the data can't support, such as "caused" when you only know "happened together"
- Confidential data from an employer, even with the names removed, unless you have permission

## How many projects do you need?

Two or three. Finish them properly, publish them where a recruiter can open them without an account, and be ready to talk through every decision.

If you want help choosing and shaping projects, the [Global Talent Package](/packages) builds them with you around your industry and interests.`,
    sources: [],
  },
  {
    slug: "cv-and-linkedin-for-global-data-jobs",
    title: "How to write a CV and LinkedIn profile for global data jobs",
    metaTitle: "CV and LinkedIn Tips for Global Data Jobs",
    desc: "Practical advice on writing a CV and LinkedIn profile for international data roles: what to cut, how to describe projects and how to handle work permission.",
    category: "Careers", date: "2026-12-28", program: "data-analytics",
    takeaways: ["Lead with evidence: a project, a result, a link.", "Match the words in the job advert when they are true of you.", "Be direct about location and permission to work."],
    body: `A CV for global data jobs should be one or two pages, start with evidence of your skills and use the language of the job advert. Your LinkedIn profile should tell the same story and make it easy to open your work. Recruiters abroad may not know your university or employer, so your projects have to do the talking.

## What should you cut from your CV?

Conventions differ by country, but for roles in the UK, US and Canada, leave out:

- your photograph, date of birth, religion, marital status and state of origin
- a career objective that says you are "seeking a challenging position"
- a list of every short course you have taken
- "Microsoft Office" as a skill, when you could say what you built with Excel

## How should you describe your work?

Write what you did, how, and what changed. Compare these two lines:

- *Weak:* "Responsible for monthly reports."
- *Strong:* "Rebuilt the monthly sales report in Power BI, which cut preparation from two days to two hours."

Use only numbers you can explain in an interview. If you don't have a number, describe the decision your work led to.

## How do you show projects without job experience?

Give projects their own section above education. For each one, include a title a stranger would understand, one line on the question, one on the result, the tools, and a link. Treat a good project like a short job.

## What makes a LinkedIn profile work?

- **Headline.** Say what you do and for whom: "Healthcare data analyst | SQL, Tableau | Former ICU nurse."
- **About.** Three short paragraphs: what you do, proof, and what you want next.
- **Featured.** Pin your two best projects.
- **Experience.** Include non-data jobs, and draw out the parts that used evidence, reporting or problem solving.
- **Activity.** Post what you learned from a project. One thoughtful post a week beats a daily slogan.

## Should you copy keywords from the job advert?

Use the same terms when they are true. If the advert says "stakeholder reporting" and you wrote "sent updates to managers", change yours. Don't list a tool you can't use. A short practical test will expose it.

## How do you handle visas and time zones?

Be direct. If you need sponsorship, don't hide it until the final interview. For remote roles, state your time zone and the hours you can overlap. Read the advert closely, because "remote" often means remote within one country.

## What should you check before you apply?

- Does the first third of page one prove you can do this job?
- Can every link be opened without signing in?
- Do the dates on your CV and LinkedIn match?
- Has someone else read it aloud to you?

CV and LinkedIn work is included in our [Global Talent Package](/packages), along with projects tailored to your industry.`,
    sources: [],
  },
];
export const articleBySlug = (s) => ARTICLES.find((a) => a.slug === s);
