/**
 * All of the site's content lives in this file.
 * Edit text here; the layout code reads from it and doesn't need to change.
 */

export type SkillId =
  | "power-bi"
  | "tableau"
  | "sql"
  | "snowflake"
  | "excel"
  | "alteryx"
  | "python"
  | "aws"
  | "snowflake-cortex"
  | "copilot-studio"
  | "llm"
  | "power-apps"
  | "power-automate"
  | "dataverse"
  | "salesforce"
  | "azure-devops"
  | "react"
  | "svelte"
  | "typescript"
  | "azure-foundry"
  | "financial-modeling"
  | "pricing-strategy"
  | "ab-testing"
  | "agile"
  | "requirements";

export type Skill = { id: SkillId; name: string };
export type SkillGroup = { name: string; description: string; skills: Skill[] };

export type Bullet = {
  id: string;
  text: string;
  skills: SkillId[];
};

export type Role = {
  title: string;
  team: string;
  start: string;
  end: string;
  bullets: Bullet[];
};

export type Highlight = {
  /** Short figure shown on the terrain peak, e.g. "$300K". */
  value: string;
  /** What the figure means, in a few words. */
  label: string;
  /** Relative height of the peak, 0–1. */
  weight: number;
  /** The bullet (or project) this result comes from; clicking the peak scrolls there. */
  target: string;
};

export const profile = {
  name: "Nishant Kannan",
  role: "Business Intelligence and Data Science Professional",
  tagline:
    "I turn complex business data into the insights, tools and AI workflows that help organizations grow revenue and work smarter.",
  about: [
    "I help businesses make better decisions, faster. My work sits where data, technology and strategy meet: taking information scattered across ERPs, CRMs and spreadsheets and turning it into dashboards, models and AI-driven tools that people rely on every day.",
    "Over the past four years I've partnered with pricing, sales, finance, marketing, engineering, IT and operations teams to replace slow, manual processes with automated systems, sharpen pricing and revenue strategy, and give leaders clear visibility into where the opportunity is. That work has delivered millions in sales growth and hundreds of thousands of dollars a year in recovered labor.",
    "I start with the business problem, not the technology. A background in pricing and finance means I understand the numbers behind every decision, and hands-on depth in SQL, Snowflake, Power BI, Python and generative AI means I can take a solution from idea to adoption myself. I'm at my best when a project removes a bottleneck for good.",
  ],
  linkedin: "https://www.linkedin.com/in/nishant-kannan/",
  github: "https://github.com/nishantkannan",
  resumePdf: "/resume.pdf",
};

export const highlights: Highlight[] = [
  { value: "$800M+", label: "parts portfolio managed", weight: 1, target: "b-portfolio" },
  { value: "$300K/yr", label: "engineering labor eliminated", weight: 0.86, target: "b-ai-solutions" },
  { value: "$1.9M+", label: "projected sales growth", weight: 0.74, target: "b-pricing-reviews" },
  { value: "+13%", label: "portfolio revenue in two years", weight: 0.64, target: "b-opportunity" },
  { value: "40%", label: "faster inquiry responses", weight: 0.56, target: "b-crm" },
  { value: "2nd / 38", label: "teams at the GRID hackathon", weight: 0.5, target: "project-grid" },];

export const skillGroups: SkillGroup[] = [
  {
    name: "Data and BI",
    description: "Modeling, querying and reporting",
    skills: [
      { id: "power-bi", name: "Power BI" },
      { id: "sql", name: "SQL" },
      { id: "snowflake", name: "Snowflake" },
      { id: "tableau", name: "Tableau" },
      { id: "excel", name: "Excel" },
      { id: "alteryx", name: "Alteryx" },
    ],
  },
  {
    name: "AI and cloud",
    description: "Agents, LLM workflows and pipelines",
    skills: [
      { id: "snowflake-cortex", name: "Snowflake Cortex" },
      { id: "aws", name: "AWS" },
      { id: "copilot-studio", name: "Copilot Studio" },
      { id: "llm", name: "LLM workflows" },
      { id: "python", name: "Python (pandas, NumPy, scikit-learn)" },
      { id: "azure-foundry", name: "Azure Foundry" },
      { id: "react", name: "React" },
      { id: "svelte", name: "Svelte" },
      { id: "typescript", name: "TypeScript" },
    ],
  },
  {
    name: "Apps and automation",
    description: "Tools that replace email-and-spreadsheet processes",
    skills: [
      { id: "power-apps", name: "Power Apps" },
      { id: "power-automate", name: "Power Automate" },
      { id: "dataverse", name: "Dataverse" },
      { id: "salesforce", name: "Salesforce CRM" },
      { id: "azure-devops", name: "Azure DevOps" },
    ],
  },
  {
    name: "Business methods",
    description: "How the work gets scoped and judged",
    skills: [
      { id: "pricing-strategy", name: "Pricing strategy" },
      { id: "financial-modeling", name: "Financial modeling" },
      { id: "ab-testing", name: "A/B testing" },
      { id: "requirements", name: "Requirements, QA and UAT" },
      { id: "agile", name: "Agile" },
    ],
  },
];

export const experience: { company: string; roles: Role[] } = {
  company: "Caterpillar Inc.",
  roles: [
    {
      title: "Business Intelligence Analyst",
      team: "Global Financial Services Division",
      start: "Jun 2025",
      end: "Present",
      bullets: [
        {
          id: "b-ai-solutions",
          text: "Architect AI solutions in Snowflake Cortex, AWS and Copilot Studio that accelerate auditing, remove manual bottlenecks and deliver accurate data on demand, eliminating $300K a year in labor costs.",
          skills: ["snowflake-cortex", "aws", "copilot-studio", "llm", "snowflake", "sql"],
        },
        {
          id: "b-compliance",
          text: "Accelerated the discount program compliance process by streamlining verification that dealers meet every eligibility requirement before discount claims are paid out.",
          skills: ["llm", "snowflake", "sql"],
        },
        {
          id: "b-approvals",
          text: "Automated a pricing approval process of 25+ requests a month, previously run on Excel, PowerPoint and email, with a Power App that handles the approval flow, data queries, impact summary and record logging.",
          skills: ["power-apps", "power-automate", "dataverse", "excel"],
        },
        {
          id: "b-dashboards",
          text: "Built and manage a suite of Power BI dashboards, with adoption plans, that consolidate ERP, invoicing and CRM data in Snowflake for on-demand reporting on revenue, discount spend, profitability and global opportunity.",
          skills: ["power-bi", "snowflake", "sql"],
        },
        {
          id: "b-crossfunctional",
          text: "Lead cross-functional analytics requests across Pricing, Sales, IT and Marketing: turning requirements into Azure DevOps work, mapping processes, and running QA and UAT through to adoption.",
          skills: ["azure-devops", "requirements", "agile"],
        },
      ],
    },
    {
      title: "Revenue Analyst",
      team: "Global Parts Pricing",
      start: "Aug 2022",
      end: "Jun 2025",
      bullets: [
        {
          id: "b-crm",
          text: "Cut average customer and dealer inquiry response time by 40% by leading the rollout of Salesforce CRM for 500+ monthly inquiries, including the requirements and user adoption plan.",
          skills: ["salesforce", "requirements"],
        },
        {
          id: "b-portfolio",
          text: "Oversaw the strategic and financial direction of a parts portfolio of more than $800M in revenue, using inflation analysis, market and competitive research, and sales data.",
          skills: ["pricing-strategy", "financial-modeling", "excel", "sql"],
        },
        {
          id: "b-dealer-requests",
          text: "Sped up pricing request turnaround by consolidating 8,000+ dealer requests into a stakeholder-facing dashboard.",
          skills: ["power-bi", "sql"],
        },
        {
          id: "b-pricing-reviews",
          text: "Generated $1.9M+ in projected global sales growth by leading 7+ strategic pricing reviews that aligned discounts with market demand, competitive benchmarks and customer value.",
          skills: ["pricing-strategy", "financial-modeling"],
        },
        {
          id: "b-opportunity",
          text: "Grew global revenue for my portfolio by 13% over two years with an Opportunity Tracker in Power BI and SQL that shows sales where opportunity is high and lost sales are rising.",
          skills: ["power-bi", "sql"],
        },
        {
          id: "b-launches",
          text: "Worked across Sales, IT, Engineering, Operations and Marketing on launch plans that brought new products into markets worldwide.",
          skills: ["requirements"],
        },
      ],
    },
    {
      title: "Parts Pricing Intern",
      team: "Global Parts Pricing",
      start: "May 2022",
      end: "Aug 2022",
      bullets: [
        {
          id: "b-contracts",
          text: "Reconciled 3 major account contracts using Excel financial models that simulated the impact of price changes.",
          skills: ["excel", "financial-modeling"],
        },
        {
          id: "b-price-changes",
          text: "Deployed 40+ price changes to correct errors and respond to inflation and sudden demand shifts.",
          skills: ["pricing-strategy"],
        },
        {
          id: "b-orders",
          text: "Built an order tracking dashboard in SQL and Power BI covering about 15K purchase orders a month to catch shipping and delivery delays.",
          skills: ["power-bi", "sql"],
        },
      ],
    },
  ],
};

export type ProjectCategory = "ai" | "data-science" | "hackathon";

/** Projects are grouped under these headings, in this order. Hackathons get their own section. */
export const projectCategories: { id: ProjectCategory; name: string }[] = [
  { id: "ai", name: "AI" },
  { id: "data-science", name: "Data science" },
  { id: "hackathon", name: "Hackathons" },
];

export type Project = {
  id: string;
  category: ProjectCategory;
  name: string;
  /** Shorter name for the project's roadside sign in the 3D drive, when the full name is too long. */
  signName?: string;
  /** Shorter result for the roadside sign, when the badge text is too long for it. */
  signResult?: string;
  date: string;
  /** Short result shown as a badge. Leave out when there isn't one. */
  result?: string;
  text: string;
  skills: SkillId[];
  /** A page on this site with more detail, or an external URL (opens in a new tab). */
  href?: string;
  linkLabel?: string;
  /** Headline numbers shown on the card. The churn model's come from its report (see page.tsx). */
  stats?: { value: string; label: string }[];
  /** Screenshot shown at the top of the card (2:1, stored in public/projects). */
  image?: { src: string; alt: string; width: number; height: number };
  /** Cumulative gains curve shown at the top of the card, as [share called, share of churners reached].
   *  The churn model's comes from its report (see page.tsx). */
  gains?: [number, number][];
};

export const projects: Project[] = [
  {
    id: "project-neural-quest",
    category: "ai",
    name: "Neural Quest",
    date: "Nov 2026",
    text: "Designed and built a browser-based 3D game that teaches how large language models work. Players guide Echo, a courier drone, as it carries a prompt up a tower of eight worlds covering tokenization, embeddings, positional encoding, attention, Transformer layers, sampling, training and RAG. Each world turns one concept into a hands-on puzzle backed by real calculations, with a built-in view that shows the numbers behind each move.",
    skills: ["react", "typescript", "llm"],
    href: "https://nishantkannan.github.io/Neural-quest/",
    linkLabel: "Play Neural Quest",
    image: {
      src: "/projects/neural-quest-home.jpg",
      alt: "Neural Quest's home screen: the game's logo over a colourful tower of eight floors on a floating island, with Echo the drone and New Game and Lesson Mode buttons.",
      width: 1200,
      height: 600,
    },
  },
  {
    id: "project-fraud",
    category: "data-science",
    name: "Credit card fraud detection",
    signName: "Fraud model",
    date: "Dec 2026",
    result: "73% of fraudulent transactions flagged",
    signResult: "73% of fraud flagged",
    text: "Built a model that spots fraudulent credit card payments among nearly 285,000 transactions. To make sure it would hold up in the real world, I trained it on older payments and tested it only on newer ones it had never seen. It sends just 1 in every 930 payments for review, yet those alerts catch 73% of the fraud, and nearly 9 in 10 of them turn out to be real fraud. Under the hood it uses Python and gradient boosting, sets its alert level by weighing the cost of a review against the cost of missed fraud, and explains every alert. An interactive dashboard simulates the business impact: adjust the alert level and review costs to see how many frauds are stopped, how many customers are flagged by mistake, and the net savings.",
    skills: ["python", "react", "typescript"],
    href: "/projects/fraud-detection",
    linkLabel: "Open the dashboard",
    image: {
      src: "/projects/fraud-detection-cover.jpg",
      alt: "Fraud model summary: 54 of 74 frauds found in 56,746 payments, with 73% of frauds caught, 89% of alerts being fraud and a PR-AUC of 0.79, above a grid of every payment with caught frauds, missed frauds and false alarms marked.",
      width: 1200,
      height: 600,
    },
  },
  {
    id: "project-churn",
    category: "data-science",
    name: "Bank customer churn model",
    signName: "Churn model",
    date: "Aug 2026",
    text: "Built a churn model for 10,000 bank customers in Python: found and removed a column that leaked the answer, compared four models with nested cross-validation, chose the alert cut-off without touching the test set, and explained every score with SHAP. An interactive React report lets you move the cut-off and see what it's worth.",
    skills: ["python", "react", "typescript"],
    href: "/projects/churn",
    linkLabel: "Explore the model",
  },
  {
    id: "project-ai-mastery",
    category: "hackathon",
    name: "Caterpillar AI Mastery Hackathon",
    date: "Nov 2026",
    text: "Built an AI onboarding web app that creates role-specific onboarding plans in a gamified UI, and consolidates all access and onboarding information into an AI assistant, to streamline employee onboarding and reduce personnel downtime.",
    skills: ["svelte", "typescript", "azure-foundry", "llm"],
  },
  {
    id: "project-grid",
    category: "hackathon",
    name: "Caterpillar GRID Hackathon",
    date: "Jun 2026",
    result: "2nd of 38 teams",
    text: "Built a React web app that surfaces the highest-opportunity construction and mining projects worldwide, with an AI agent that predicts high-value customers and charts of competitive data, regional project value and sales priorities.",
    skills: ["react", "llm"],
  },
];

export const education = {
  school: "University of Arizona, Eller College of Management",
  location: "Tucson, AZ",
  degree: "Bachelor of Science in Business Administration",
  minor: "Statistics and Data Science",
  honors: [
    "National Merit Finalist Scholarship",
    "National AP Scholar",
    "Dean's List (2020, 2021, 2022)",
  ],
};

export const certifications = [
  { name: "Project Management 101/102", year: "2025" },
  { name: "Olympus Analytics in Finance", year: "2022" },
  { name: "Udacity SQL for Data Analysis", year: "2022" },
  { name: "Google Analytics", year: "2021" },
];
