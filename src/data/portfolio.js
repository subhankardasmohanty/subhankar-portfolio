export const siteConfig = {
  name: "Subhankar Das Mohanty",
  shortName: "Subhankar",
  monogram: "SDM",
  role: "Computer Science Engineering Student | Aspiring Software Engineer",
  tagline:
    "Building software, solving problems, and exploring the possibilities of technology.",
  location: "Bhubaneswar, India",
  profileImage:
    process.env.NEXT_PUBLIC_PROFILE_IMAGE_URL || "/images/photo-dp-me.jpeg",
  siteUrl: "https://subhankardasmohanty.dev",
  email: {
    // Configure your email address here when ready to enable direct mailto links
    address: "",
    placeholder: "Direct email configurable in src/data/portfolio.js",
    note: "Prefer reaching out on LinkedIn or GitHub in the meantime.",
  },
};

export const socialLinks = {
  github: {
    label: "GitHub",
    url: "https://github.com/subhankardasmohanty",
    handle: "@subhankardasmohanty",
  },
  linkedin: {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/subhankar-das-mohanty/",
    handle: "subhankar-das-mohanty",
  },
  leetcode: {
    label: "LeetCode",
    url: "https://leetcode.com/u/subhankar_das_mohanty/",
    handle: "subhankar_das_mohanty",
  },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "DSA", href: "#problem-solving" },
  { label: "Contact", href: "#contact" },
];

export const aboutData = {
  paragraphs: [
    "I am a B.Tech Computer Science and Engineering student at Siksha 'O' Anusandhan, ITER, Bhubaneswar, graduating in 2029. I enjoy turning ideas into reliable software and understanding how systems work beneath the surface.",
    "My core interests span Software Development, Data Structures & Algorithms, Backend Engineering, and AI/ML. I focus on continuous learning—strengthening my fundamentals through consistent problem solving and applying them by building practical, real-world projects.",
  ],
  highlights: [
    {
      label: "Degree",
      value: "B.Tech in CSE",
    },
    {
      label: "Institute",
      value: "Siksha 'O' Anusandhan, ITER",
    },
    {
      label: "Expected Graduation",
      value: "2029",
    },
    {
      label: "Focus Areas",
      value: "Software Dev, DSA, Backend, AI/ML",
    },
  ],
};

export const skillCategories = [
  {
    title: "Programming",
    iconName: "Code2",
    description: "Core languages used for problem solving and application logic.",
    items: ["Java", "Python", "JavaScript"],
  },
  {
    title: "Frontend",
    iconName: "Layout",
    description: "Building responsive, accessible, and interactive user interfaces.",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    iconName: "Server",
    description: "Designing APIs, server-side logic, and relational data models.",
    items: ["Node.js", "Express.js", "PostgreSQL"],
  },
  {
    title: "Tools",
    iconName: "Wrench",
    description: "Version control and daily development environments.",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"],
  },
];

export const projects = [
  {
    id: "aangara",
    title: "AANGARA",
    subtitle: "Industrial Energy & Carbon Intelligence",
    description:
      "An industrial energy transition and carbon intelligence platform that helps businesses evaluate renewable energy adoption, carbon performance and financial feasibility.",
    tags: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
    status: "Live",
    liveUrl: "https://aangara-subh.vercel.app/",
    githubUrl: null,
  },
  {
    id: "sybros",
    title: "SYBROS",
    subtitle: "Streetwear & Digital Commerce Concept",
    description:
      "A premium streetwear clothing brand and e-commerce concept focused on modern aesthetics and digital shopping experiences.",
    tags: ["Next.js", "React", "Tailwind CSS", "UI/UX"],
    status: "In Development",
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "dsa-journey",
    title: "DSA JOURNEY",
    subtitle: "Java Data Structures & Algorithms",
    description:
      "My journey of solving Data Structures and Algorithms problems using Java.",
    tags: ["Java", "Data Structures", "Algorithms"],
    status: "Active",
    liveUrl: null,
    githubUrl: "https://github.com/subhankardasmohanty/DSA",
  },
];

export const achievements = [
  {
    id: "hackathon-winner",
    title: "Hackathon Winner",
    subtitle: "First Place Finish",
    description:
      "Won a hackathon by collaborating under time constraints to design, build, and present a working software solution.",
    badge: "Winner",
  },
  {
    id: "soa-ideathon",
    title: "Top 10 Achievement at SOA Ideathon",
    subtitle: "Siksha 'O' Anusandhan",
    description:
      "Secured a Top 10 placement at SOA Ideathon for pitching a structured, technology-driven solution.",
    badge: "Top 10",
  },
];

export const educationData = {
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Computer Science and Engineering",
  institution: "Siksha 'O' Anusandhan, ITER",
  location: "Bhubaneswar",
  expectedGraduation: "2029",
};

export const problemSolvingData = {
  language: "Java",
  problemsSolved: "200+",
  platform: "LeetCode",
  profileUrl: "https://leetcode.com/u/subhankar_das_mohanty/",
  summary:
    "Consistent practice in Data Structures and Algorithms using Java, focusing on writing clean, time- and space-efficient solutions.",
  topics: [
    "Arrays & Strings",
    "Linked Lists",
    "Stacks & Queues",
    "Trees & Graphs",
    "Recursion & Backtracking",
    "Dynamic Programming",
  ],
};

export const contactData = {
  heading: "Let's Connect",
  message:
    "I am always open to discussing software engineering, interesting project ideas, hackathons, or learning opportunities. Feel free to reach out through any of the platforms below.",
};
