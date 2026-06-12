export const profile = {
  name: "Simran Kaur Saggu",
  role: "Frontend Developer",
  location: "Navi Mumbai, India",
  email: "simrankaursaggu2000@gmail.com",
  phone: "+91-8369219072",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  tagline: "I build interfaces that hold up under real traffic.",
  summary:
    "Frontend developer with 3+ years building scalable, high-performance web apps in Angular and TypeScript — from enterprise dashboards to streaming platforms handling 80M+ concurrent viewers. I care about the milliseconds: render performance, state management, and interfaces that stay smooth when everything else is on fire.",
};

export const stats = [
  { label: "Years experience", value: "3+" },
  { label: "Peak concurrent viewers shipped for", value: "80M+" },
  { label: "Faster ops resolution on JawsNetOps", value: "30%" },
  { label: "UX efficiency gain at Jio", value: "40%" },
];

export const skillGroups = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Java"],
  },
  {
    category: "Frontend",
    items: ["Angular", "Angular Material", "RxJS", "NgRx", "HTML5", "CSS3", "SCSS", "Bootstrap", "Vanilla JS"],
  },
  {
    category: "UI / UX",
    items: ["Figma", "Canva", "Accessibility (WCAG)", "Design Systems", "Responsive Design"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Spring Boot", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB", "Oracle"],
  },
  {
    category: "DevOps & Tools",
    items: ["Git", "GitHub", "Docker", "Kubernetes", "Jenkins", "Azure DevOps"],
  },
  {
    category: "Testing",
    items: ["Cypress", "Postman", "Unit Testing", "CI/CD", "Agile"],
  },
  {
    category: "AI Tooling",
    items: ["GitHub Copilot", "Cursor AI", "Claude", "Perplexity"],
  },
];

export const experience = [
  {
    company: "Reliance Jio",
    role: "Software Developer",
    period: "Oct 2023 — Present",
    points: [
      "Led frontend development using Angular and TypeScript, building scalable UI architecture for enterprise-grade applications.",
      "Developed reusable, modular UI components, improving development efficiency and consistency across applications.",
      "Built responsive dashboards and interactive interfaces, improving user experience and operational efficiency by 40%.",
      "Optimized frontend performance with lazy loading, code splitting, and efficient rendering — cutting page load time significantly.",
      "Implemented state management with RxJS and NgRx to handle complex, high-frequency data flows.",
      "Integrated frontend apps with REST APIs for seamless data flow and smooth interactions.",
    ],
  },
  {
    company: "Two Waits",
    role: "Software Developer Intern",
    period: "Dec 2021 — Apr 2022",
    points: [
      "Worked on frontend features and API integration, improving UI responsiveness and contributing to scalable web applications.",
    ],
  },
];

export const projects = [
  {
    name: "Jio Hotstar Matrix",
    subtitle: "Live Streaming Observability Platform",
    description:
      "High-performance frontend dashboards for IPL-scale streaming events, supporting scenarios with 80M+ concurrent viewers. Real-time UI modules consuming data via WebSockets with optimized polling for low-latency updates.",
    highlights: [
      "Advanced state management with RxJS + NgRx for high-frequency streams without UI blocking",
      "Optimized Angular change detection with OnPush, trackBy, and memoization",
      "Lazy loading and code splitting for faster runtime performance",
    ],
    stack: ["Angular", "TypeScript", "SCSS", "RxJS", "NgRx", "WebSockets", "REST APIs"],
  },
  {
    name: "JawsNetOps",
    subtitle: "Intelligent Network Operations Utility",
    description:
      "Led frontend development on a network operations tool, building scalable and modular UI components that reduced resolution time by 30%.",
    highlights: [
      "Reduced resolution time by 30% through modular UI architecture",
      "Optimized state management and rendering with RxJS",
      "Reduced unnecessary re-renders for snappier UI responsiveness",
    ],
    stack: ["Angular", "TypeScript", "SCSS", "RxJS", "REST APIs"],
  },
];

export const education = {
  school: "Maharana Pratap Engineering College (AKTU)",
  location: "Kanpur, India",
  degree: "B.Tech in Computer Science Engineering",
  gpa: "8.8",
  period: "2019 — 2023",
};

export const achievements = [
  "First Division with Honors in B.Tech CSE, 2023",
  "Finalist, Google Code Jam 2023",
  "Winner, Hackfest 2022",
  "AWS Cloud Computing & Google Associate Cloud Engineer certified",
  "Goldman Sachs Virtual Programme certificate",
];

// Tech logos used in the matching game — emoji-free, rendered as styled tags
export const gameTech = [
  "Angular", "TypeScript", "RxJS", "NgRx",
  "React", "Docker", "MongoDB", "AWS",
];
