// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Harshith Grandhi",
  role: "Data Science & Software Development",
  intro:
    "M.Tech Data Science student building machine learning models, data pipelines and full-stack web applications.",
  about: [
    "I am pursuing an M.Tech in Data Science at Amrita Vishwa Vidyapeetham, with a background in computer science and hands-on experience in Python, SQL, machine learning and data analytics.",
    "I have built predictive models, data pipelines and automation solutions for real-world problems, and worked as a full stack developer intern on React, Node.js and MongoDB applications. I am passionate about software engineering, analytics and cloud technologies.",
  ],
  resume: "/Harshith_Grandhi_Resume.pdf",
};

export const links = {
  email: "harshith7103@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshith-grandhi",
  github: "https://github.com/Harshith7103",
  leetcode: "https://leetcode.com/u/Harshith_71038/",
};

export const sections = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "languages", label: "Languages" },
  { id: "contact", label: "Contact" },
];

// `logo` is a file in /public/skills and `color` is the glow shown on hover.
export type Skill = { name: string; logo: string; color: string };

export const skills: Skill[] = [
  { name: "Python", logo: "python", color: "#ffd845" },
  { name: "Java", logo: "java", color: "#f58219" },
  { name: "NumPy", logo: "numpy", color: "#4dabcf" },
  { name: "Pandas", logo: "pandas", color: "#e70488" },
  { name: "Scikit-learn", logo: "scikitlearn", color: "#f89939" },
  { name: "TensorFlow", logo: "tensorflow", color: "#ff8f00" },
  { name: "MySQL", logo: "mysql", color: "#2fa4d0" },
  { name: "PostgreSQL", logo: "postgresql", color: "#5c93c9" },
  { name: "MongoDB", logo: "mongodb", color: "#5fb04b" },
  { name: "AWS", logo: "amazonwebservices", color: "#ff9900" },
  { name: "Salesforce", logo: "salesforce", color: "#00a1e0" },
  { name: "Git", logo: "git", color: "#f34f29" },
];

export type Job = {
  title: string;
  company: string;
  type: string;
  period: string;
  tags: string[];
  points: string[];
  badges?: string[];
  link?: { label: string; url: string };
};

export const experience: Job[] = [
  {
    title: "Full Stack Web Developer Intern",
    company: "SocialTek AI ML Business Solutions Pvt Ltd",
    type: "Onsite internship, Hyderabad",
    period: "Jan 2025 – June 2025",
    tags: ["React", "Node.js", "MongoDB"],
    points: [
      "Developed and enhanced full-stack web applications using React, Node.js and MongoDB across frontend and backend components.",
      "Built and integrated core application features and reusable modules to meet business and user requirements.",
      "Developed responsive, interactive React interfaces with a focus on component-based architecture and user experience.",
      "Implemented backend APIs in Node.js and integrated them with MongoDB for efficient data storage and retrieval.",
      "Collaborated with the development team to debug issues, integrate modules and improve overall application functionality.",
    ],
  },
  {
    title: "Salesforce Developer Intern",
    company: "SmartInternz, in partnership with SmartBridge and AICTE",
    type: "8-week virtual internship",
    period: "Nov 2023 – Jan 2024",
    tags: ["Apex", "LWC", "Flows", "Salesforce CLI", "VS Code"],
    points: [
      "Completed an 8-week virtual internship and its Salesforce Trailhead modules, covering development, configuration, automation and application development.",
      "Learned Salesforce fundamentals, organizational setup, and relationships and process automation.",
      "Studied the types of Flows and Salesforce security.",
      "Covered Apex programming, testing and debugging, with VS Code and Salesforce CLI setup.",
      "Explored Lightning Web Components (LWC) and APIs.",
    ],
    badges: ["Apex Specialist", "Process Automation Specialist", "Developer Super Set"],
    link: { label: "View Trailblazer profile", url: "https://www.salesforce.com/trailblazer/harshithgrandhi" },
  },
];

export type Project = {
  art: "sentiment" | "forecast" | "dashboard";
  title: string;
  summary: string;
  highlight: { value: string; label: string };
  tags: string[];
  points: string[];
  url?: string; // Add a repository link to show a "View code" button.
};

export const projects: Project[] = [
  {
    art: "sentiment",
    title: "Crypto News Sentiment Analysis",
    summary: "Classifies crypto news as positive, negative or neutral with a fine-tuned BERT model.",
    highlight: { value: "0.96", label: "best F1-score, from BERT" },
    tags: ["Python", "NLP", "Deep Learning", "BERT"],
    points: [
      "Built a sentiment classification system on 31K+ crypto news samples, comparing six ML/DL models across positive, negative and neutral classes.",
      "Fine-tuned BERT for transformer-based sentiment classification, achieving the best F1-score of 0.96 and strong performance across all three classes.",
    ],
  },
  {
    art: "forecast",
    title: "Bitcoin Price Prediction",
    summary: "Forecasts the next hour's Bitcoin price from news sentiment and technical indicators.",
    highlight: { value: "TCN", label: "best model, ahead of TCN-BiGRU" },
    tags: ["Python", "Time Series", "TCN"],
    points: [
      "Reimplemented a multimodal Bitcoin forecasting framework integrating sentiment, time-lagged correlations and technical indicators for next-hour price prediction.",
      "Developed and evaluated TCN and TCN-BiGRU models using R² metrics, with TCN achieving the best overall performance.",
    ],
  },
  {
    art: "dashboard",
    title: "Real-Time AI Operations Dashboard",
    summary: "Monitors AI workflows, system activity and operational metrics in one interface.",
    highlight: { value: "Full stack", label: "React interface to MongoDB models" },
    tags: ["React.js", "Node.js", "MongoDB"],
    points: [
      "Developed a full-stack dashboard to monitor AI workflows, system activity and operational metrics using interactive React interfaces.",
      "Built Node.js APIs with MongoDB models for real-time data access, activity tracking and modular feature integration.",
    ],
  },
];

export const education: { degree: string; school: string; period: string; note?: string }[] = [
  {
    degree: "Master of Technology in Data Science",
    school: "Amrita Vishwa Vidyapeetham, Coimbatore",
    period: "July 2025 – May 2027",
    note: "In progress",
  },
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "Gurukul Kangri Deemed to be University, Haridwar",
    period: "July 2020 – July 2024",
    note: "CGPA: 8.24/10",
  },
  {
    degree: "Class XII, MPC",
    school: "Tirumula Junior Kalasala",
    period: "March 2018 – March 2020",
    note: "CGPA: 8.36/10",
  },
  {
    degree: "Class X",
    school: "Sri Shirdi Sai Vidya Niketan",
    period: "March 2017 – March 2018",
    note: "CGPA: 9.8/10",
  },
];

// `url` makes the card clickable: a verification page, or a PDF in /public/certificates.
export const certifications: { name: string; issuer: string; date?: string; url?: string }[] = [
  {
    name: "Python Basics",
    issuer: "University of Michigan, Coursera",
    date: "May 2021",
    url: "https://coursera.org/verify/8ZCLEGZDDXU5",
  },
  {
    name: "Python Full Stack Web Development",
    issuer: "Social Prachar",
    date: "December 2024",
    url: "/certificates/python-full-stack-social-prachar.pdf",
  },
  { name: "Machine Learning", issuer: "Codedamn" },
];

// `native` is the language's own name and `code` its language tag.
export const languages: { name: string; native: string; code: string; note?: string }[] = [
  { name: "English", native: "English", code: "en" },
  { name: "Telugu", native: "తెలుగు", code: "te", note: "Mother tongue" },
  { name: "Hindi", native: "हिन्दी", code: "hi" },
];
