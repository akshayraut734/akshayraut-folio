/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: false // Set to false to use static SVG
};

const greeting = {
  username: "Akshay Raut",
  title: "Hi all, I'm Akshay",
  subTitle: emoji(
    "A results-driven Data Analyst with 4+ years of experience delivering actionable insights through advanced SQL optimization and predictive modeling 🚀. I specialize in banking analytics, Python-driven automation, and translating complex data into strategic executive decisions."
  ),
  resumeLink: "", // Set to empty to hide the button — add a Google Drive link to your resume PDF here
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/akshayraut734",
  linkedin: "https://www.linkedin.com/in/akshay-raut-17961a115/",
  gmail: "akshayraut141096@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "DATA ANALYST SPECIALIZING IN SQL, PYTHON AND BANKING ANALYTICS",
  skills: [
    emoji(
      "⚡ Engineer and optimize complex SQL queries across multi-million record datasets"
    ),
    emoji(
      "⚡ Build interactive BI dashboards in Power BI and Tableau for executive decision-making"
    ),
    emoji(
      "⚡ Automate reporting workflows with Python and apply NLP / predictive modeling to real business problems"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "power-bi",
      fontAwesomeClassname: "fas fa-chart-bar"
    },
    {
      skillName: "tableau",
      fontAwesomeClassname: "fas fa-chart-line"
    },
    {
      skillName: "azure",
      fontAwesomeClassname: "fab fa-microsoft"
    },
    {
      skillName: "excel",
      fontAwesomeClassname: "fas fa-file-excel"
    },
    {
      skillName: "machine-learning",
      fontAwesomeClassname: "fas fa-brain"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Flora Institute of Technology, Pune, MH",
      logo: require("./assets/images/harvardLogo.png"),
      subHeader: "Bachelor of Engineering in Civil Engineering",
      duration: "October 2020",
      desc: "",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "SQL & Databases", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Python & Automation",
      progressPercentage: "80%"
    },
    {
      Stack: "BI & Data Visualization (Power BI / Tableau)",
      progressPercentage: "85%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Data Analyst",
      company: "Quinte Financial Technologies",
      companylogo: require("./assets/images/facebookLogo.png"),
      date: "March 2024 – Present",
      desc: "Deliver strategic insights for Axos Bank across $50M+ portfolios (SFR, Collections, Auto), directly informing executive risk-mitigation strategies.",
      descBullets: [
        "Engineered and optimized complex SQL queries for multi-million record datasets, reducing execution time by 45%",
        "Designed and deployed interactive Tableau dashboards used by 8+ departmental heads, accelerating decision-making by 30%",
        "Automated manual reporting workflows in Power BI using Python, cutting reporting cycle time from 24 hours to 4 hours"
      ]
    },
    {
      role: "Business Analyst",
      company: "ADA Tech Solutions",
      companylogo: require("./assets/images/quoraLogo.png"),
      date: "June 2022 – December 2023",
      desc: "Formulated business cases and presentations guiding software configurations and client solutions, managing end-to-end data lifecycles including sorting, visualization, and web server data handling.",
      descBullets: [
        "Acted as technical liaison, troubleshooting software issues and presenting technical reports to stakeholders to ensure project alignment"
      ]
    },
    {
      role: "Data Science Associate",
      company: "Vadcore Pvt Ltd",
      companylogo: require("./assets/images/airbnbLogo.png"),
      date: "July 2021 – April 2022",
      desc: "Developed web scraping scripts to extract and aggregate high-value data from various web sources for business lead generation, performing rigorous data cleaning to ensure high efficiency for downstream analysis.",
      descBullets: [
        "Standardized automated data collection protocols, reducing manual intervention by 30% and increasing the speed of the lead generation pipeline"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "NLP AND DATA SCIENCE PROJECTS I'VE BUILT",
  projects: [
    {
      image: require("./assets/images/saayaHealthLogo.webp"),
      projectName: "Email Classification (NLP)",
      projectDesc:
        "NLP web application that identifies and filters abusive communication within organizations using a Support Vector Machine (SVM) model, automating the review of employee and customer feedback.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/akshayraut734"
        }
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"),
      projectName: "Data Science Interview Chatbot",
      projectDesc:
        "Interactive chatbot providing real-time responses to Data Science and Machine Learning interview questions, built using web scraping and data mining to aggregate a centralized knowledge base.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/akshayraut734"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Certifications I've completed in data analytics, SQL, and data science",

  achievementsCards: [
    {
      title: "Foundations: Data, Data, Everywhere",
      subtitle: "Google — Issued December 2025",
      image: require("./assets/images/cert-google-data.jpg"),
      imageAlt: "Google Certificate",
      footerLink: []
    },
    {
      title: "SQL Certification Course",
      subtitle: "Intellipaat — Issued December 2025",
      image: require("./assets/images/cert-sql-intellipaat.jpg"),
      imageAlt: "Intellipaat Certificate",
      footerLink: []
    },
    {
      title: "Data Analytics Job Simulation",
      subtitle: "Deloitte Australia via Forage — Issued June 2025",
      image: require("./assets/images/cert-deloitte-forage.jpg"),
      imageAlt: "Deloitte Certificate",
      footerLink: []
    },
    {
      title: "Data Analytics Essentials",
      subtitle: "Cisco — Issued February 2024",
      image: require("./assets/images/cert-cisco-analytics.jpg"),
      imageAlt: "Cisco Certificate",
      footerLink: []
    },
    {
      title: "IBM Developer Skills Network",
      subtitle: "ExcelR — Issued August 2021",
      image: require("./assets/images/cert-ibm-excelr.jpg"),
      imageAlt: "IBM Certificate",
      footerLink: []
    },
    {
      title: "Data Science Certification",
      subtitle: "ExcelR — Issued June 2021",
      image: require("./assets/images/cert-datascience-excelr.jpg"),
      imageAlt: "ExcelR Certificate",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true — no Medium account on file
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: "",
  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "",
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or an opportunity? My inbox is open for all.",
  number: "+91-9011141099",
  email_address: "akshayraut141096@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};