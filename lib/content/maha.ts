export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Project {
  name: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  detail: string;
  period: string;
}

export interface Skills {
  testing: string[];
  methodologies: string[];
  tools: string[];
  technologies: string[];
  processes: string[];
}

export interface Competency {
  label: string;
  icon:
    | "clipboard"
    | "bug"
    | "shield"
    | "track"
    | "globe"
    | "mobile"
    | "speed"
    | "refresh"
    | "agile"
    | "team"
    | "puzzle"
    | "eye";
}

export interface Profile {
  name: string;
  title: string;
  phone: string;
  email: string;
  linkedin: string;
  linkedinUrl: string;
  summary: string;
  experience: Experience[];
  skills: Skills;
  projects: Project[];
  education: Education[];
  competencies: Competency[];
}

export const profile: Profile = {
  name: "MAHA ALI",
  title: "Associate Quality Assurance Engineer",
  phone: "0331-6058911",
  email: "mahaali6082@gmail.com",
  linkedin: "linkedin.com/in/maha-ali-576923324",
  linkedinUrl: "https://www.linkedin.com/in/maha-ali-576923324/",
  summary:
    "Results-driven QA Engineer with 4 months of hands-on experience testing web and mobile applications. Expert in manual testing, performance testing, defect tracking, and Agile environments. Proven ability to execute 80+ test cases, manage 100+ defects, and collaborate with development teams for timely, high-quality releases.",
  experience: [
    {
      role: "Associate QA Engineer",
      company: "Simplelogix",
      location: "Pakistan",
      period: "Aug 2025 – Dec 2025",
      highlights: [
        "Executed 80+ manual test cases across web and mobile applications to ensure comprehensive quality assurance, usability standards, and feature functionality",
        "Logged, tracked, and managed 100+ defects using Trello, JIRA, and ClickUp with detailed documentation of severity levels, reproduction steps, and resolution status",
        "Performed baseline and load testing using JMeter to identify performance bottlenecks and validate application stability under various conditions",
        "Participated actively in Agile sprint planning, daily standups, and retrospective meetings to communicate test progress and improve team productivity",
        "Collaborated closely with development and product teams to verify bug fixes, regression test changes, and support timely software releases",
      ],
    },
  ],
  skills: {
    testing: [
      "Testing",
      "Sanity Testing",
      "Performance Testing",
      "Cross-Browser Testing",
      "Mobile App Testing",
      "Black Box Testing",
    ],
    methodologies: [
      "Functional Testing",
      "Regression Testing",
      "Exploratory Testing",
      "UI Testing",
      "Smoke Testing",
    ],
    tools: ["JIRA", "ClickUp", "Trello", "JMeter"],
    technologies: ["SQL", "API Testing", "Windows/iOS/Android Testing"],
    processes: [
      "Agile/Scrum",
      "SDLC",
      "STLC",
      "Defect Lifecycle",
      "Test Planning",
      "Continuous Integration",
    ],
  },
  projects: [
    {
      name: "NetScan Web & Mobile Applications",
      highlights: [
        "Designed and executed comprehensive manual, performance, and exploratory test cases with full functional coverage",
        "Tested across multiple devices, OS versions (iOS/Android), and screen sizes validating UI responsiveness and performance",
        "Coordinated with development teams for issue resolution and participated in agile sprints and retrospectives",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "NUML",
      detail: "CGPA: 3.33",
      period: "2022 – 2025",
    },
    {
      degree: "Intermediate in Computer Science",
      institution: "Post Graduate College",
      detail: "",
      period: "2019 – 2021",
    },
  ],
  competencies: [
    { label: "Test Case Design", icon: "clipboard" },
    { label: "Defect Management", icon: "bug" },
    { label: "QA", icon: "shield" },
    { label: "Bug Tracking", icon: "track" },
    { label: "Web Testing", icon: "globe" },
    { label: "Mobile Testing", icon: "mobile" },
    { label: "Performance Testing", icon: "speed" },
    { label: "Regression Testing", icon: "refresh" },
    { label: "Agile Methodology", icon: "agile" },
    { label: "Team Collaboration", icon: "team" },
    { label: "Problem Solving", icon: "puzzle" },
    { label: "Attention to Detail", icon: "eye" },
  ],
};

export const navLinks = [
  { href: "#home", label: "Home", id: "home" },
  { href: "#about", label: "About", id: "about" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#education", label: "Education", id: "education" },
  { href: "#contact", label: "Contact", id: "contact" },
] as const;
