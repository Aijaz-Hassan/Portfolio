export const profile = {
  name: "Aijaz Hassan",
  title: "Frontend Developer",
  email: "hello@aijazfrontend.dev",
  location: "India",
  availability: "Open to Frontend Developer roles",
  summary:
    "Frontend Developer with 1 year of internship experience building responsive, user-friendly web interfaces using React.js, JavaScript, HTML, and CSS.",
  about:
    "I enjoy transforming design ideas into polished digital experiences. During my internship, I developed reusable React interfaces, integrated APIs, debugged UI issues, and collaborated through Git and GitHub to deliver clean, responsive features.",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
    { label: "Email", href: "mailto:hello@aijazfrontend.dev", icon: "mail" },
  ],
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "1 Year", label: "Internship Experience" },
  { value: "4+", label: "Frontend Projects" },
  { value: "React.js", label: "Primary Stack" },
];

export const skills = [
  { name: "React.js", icon: "react", category: "Frontend" },
  { name: "JavaScript", icon: "javascript", category: "Language" },
  { name: "HTML5", icon: "html", category: "Structure" },
  { name: "CSS3", icon: "css", category: "Styling" },
  { name: "Responsive Design", icon: "device", category: "UI" },
  { name: "API Integration", icon: "api", category: "Development" },
  { name: "Git / GitHub", icon: "github", category: "Workflow" },
  { name: "UI Debugging", icon: "debug", category: "Quality" },
];

export const experience = {
  role: "Frontend Developer Intern",
  company: "Digital Product Studio",
  period: "May 2025 - May 2026",
  duration: "1 Year",
  responsibilities: [
    "Developed responsive user interfaces and reusable components with React.js, JavaScript, HTML, and CSS.",
    "Integrated REST APIs to display dynamic data with clear loading and error states.",
    "Converted UI requirements into mobile-friendly layouts across desktop, tablet, and phone sizes.",
    "Used Git and GitHub for version control, feature branches, code reviews, and collaboration.",
    "Diagnosed styling, browser, and interaction issues to improve usability and UI consistency.",
  ],
};

export const projects = [
  {
    name: "E-commerce Website",
    description:
      "A modern shopping interface featuring product filtering, cart management, product detail views, and responsive checkout flows.",
    stack: ["React.js", "CSS", "REST API"],
    icon: "cart",
  },
  {
    name: "Weather App",
    description:
      "A location-based weather dashboard showing current conditions and forecasts through live API integration.",
    stack: ["React.js", "JavaScript", "API"],
    icon: "weather",
  },
  {
    name: "Portfolio Website",
    description:
      "A fast, responsive personal portfolio with smooth navigation, reusable content cards, and a contact experience.",
    stack: ["React.js", "CSS3", "Responsive UI"],
    icon: "window",
  },
  {
    name: "Login/Register System",
    description:
      "An authentication UI with validated forms, password visibility controls, feedback states, and clean onboarding screens.",
    stack: ["React.js", "Forms", "Validation"],
    icon: "lock",
  },
];

export const education = [
  {
    qualification: "Bachelor's Degree in Computer Science",
    institution: "University of Technology",
    period: "2021 - 2025",
    detail:
      "Focused on web development, programming fundamentals, database concepts, and software engineering.",
  },
  {
    qualification: "Frontend Development Certification",
    institution: "Professional Learning Program",
    period: "2024",
    detail:
      "Practical training in modern JavaScript, React.js component design, APIs, Git, and responsive layouts.",
  },
];
