export const profile = {
  name: "Akshay Raut",
  role: "Data Analyst & Engineer",
  location: "Pune, India",
  email: "akshayraut141096@gmail.com",
  github: "https://github.com/akshayraut734",
  linkedin: "https://www.linkedin.com/in/akshay-raut-17961a115/",
  avatar: "https://avatars.githubusercontent.com/u/82512113?v=4",
  heroPortrait: "/assets/images/akshay-original-portrait.png",
  summary:
    "I turn complex data into actionable business insights. With 4+ years of experience, I specialize in banking analytics, advanced SQL, Python automation, and predictive modeling."
};

export const skills = [
  {
    icon: "database",
    title: "Data engineering",
    description: "Reliable data pipelines, query optimization and multi-million-record datasets.",
    tools: ["Advanced SQL", "Python", "PySpark", "Azure", "Databricks"]
  },
  {
    icon: "chart-bar",
    title: "Business intelligence",
    description: "Executive-ready reporting, dashboards and banking analytics that support better decisions.",
    tools: ["Power BI", "Tableau", "Excel", "Banking analytics"]
  },
  {
    icon: "brain",
    title: "Data science",
    description: "Predictive modeling, natural language processing and meaningful feature engineering.",
    tools: ["Scikit-learn", "Machine learning", "NLP", "Data analysis"]
  }
];

export const experience = [
  {
    company: "Quinte Financial Technologies",
    role: "Data Analyst",
    dates: "Mar 2024 – Present",
    description: "Deliver strategic insights for Axos Bank across $50M+ portfolios (SFR, Collections and Auto), supporting executive risk-mitigation strategies.",
    achievements: [
      "Optimized SQL queries across multi-million-record datasets, reducing execution time by 45%.",
      "Built Tableau dashboards used by 8+ departmental heads, accelerating decision-making by 30%.",
      "Automated Power BI reporting with Python, reducing reporting cycle time from 24 hours to 4 hours."
    ],
    stack: ["SQL", "Python", "Power BI", "Tableau", "Banking"]
  },
  {
    company: "ADA Tech Solutions",
    role: "Business Analyst",
    dates: "Jun 2022 – Dec 2023",
    description: "Managed end-to-end data workflows, formulated business cases and guided software configurations for client solutions.",
    achievements: [
      "Acted as technical liaison, resolved software issues and presented technical reports to stakeholders."
    ],
    stack: ["Analytics", "Reporting", "Business requirements"]
  },
  {
    company: "Vadcore Pvt Ltd",
    role: "Data Science Associate",
    dates: "Jul 2021 – Apr 2022",
    description: "Developed web-scraping scripts and cleaned high-value data for business lead generation and downstream analysis.",
    achievements: [
      "Standardized automated data collection, reducing manual intervention by 30% and increasing pipeline speed."
    ],
    stack: ["Python", "Web scraping", "Data cleaning"]
  }
];

export const projects = [
  {
    name: "Credit Risk & Default Prediction",
    category: "Analytics",
    icon: "shield-alt",
    description: "An end-to-end financial risk modeling pipeline for estimating probability of default, analyzing borrower profiles and evaluating credit scoring models.",
    steps: ["Loan data", "Risk features", "Predictive model"],
    tools: ["Python", "SQL", "Machine learning"],
    repo: "Credit-Risk-Analysis"
  },
  {
    name: "Lead Funnel & Conversion Scoring",
    category: "Analytics",
    icon: "filter",
    description: "Marketing analytics and machine learning for identifying funnel drop-offs and prioritizing high-potential leads using predictive conversion scores.",
    steps: ["Lead data", "Funnel analysis", "Lead scoring"],
    tools: ["Python", "EDA", "Classification"],
    repo: "ULP-Lead-Funnel"
  },
  {
    name: "NLP Email Classification",
    category: "NLP",
    icon: "envelope-open-text",
    description: "Text preprocessing, TF-IDF feature extraction and machine learning models for automatic email classification and communication review.",
    steps: ["Raw email", "TF-IDF", "Classification"],
    tools: ["Python", "NLP", "SVM"],
    repo: "Project-on-NLP-classification-of-emails"
  },
  {
    name: "Data Science Interview Chatbot",
    category: "NLP",
    icon: "comments",
    description: "An interactive interview assistant that uses text processing and similarity search to retrieve answers about machine learning, statistics and data science.",
    steps: ["Question", "Vectorization", "Best answer"],
    tools: ["Python", "NLP", "Similarity search"],
    repo: "Data-Science-Interview-Chatbot"
  }
];

export const certificates = [
  ["Foundations: Data, Data, Everywhere", "Google", "Dec 2025", "cert-google-data.jpg"],
  ["SQL Certification Course", "Intellipaat", "Dec 2025", "cert-sql-intellipaat.jpg"],
  ["Data Analytics Job Simulation", "Deloitte Australia via Forage", "Jun 2025", "cert-deloitte-forage.jpg"],
  ["Data Analytics Essentials", "Cisco", "Feb 2024", "cert-cisco-analytics.jpg"],
  ["IBM Developer Skills Network", "ExcelR", "Aug 2021", "cert-ibm-excelr.jpg"],
  ["Data Science Certification", "ExcelR", "Jun 2021", "cert-datascience-excelr.jpg"]
];

export const education = {
  degree: "Bachelor of Engineering in Civil Engineering",
  school: "Flora Institute of Technology, Pune, MH",
  date: "Oct 2020"
};
