import type {
  ProfileData,
  Project,
  Experience,
  Education,
  Certification,
} from "@/types";

export const derekProfile: ProfileData = {
  username: "derekgembus",
  displayName: "Derek Gembus",
  headline: "Full Stack Developer",
  bio: "I build across the stack, from C# game server mods and custom Discord bots to Perl-based ETL pipelines and SQL architect",
  website: "derekgembus.com",
  avatarUrl: "/images/avatars/derek-gembus.jpg",
  followers: 2,
  tags: [
    "ReactJS",
    "Python",
    "Android Development",
    "Perl",
    "SQL",
    "Web Development",
    "Web Developer",
    "HTML/CSS/JavaScript",
    "NextJS",
  ],
  socialLinks: [
    { platform: "YouTube", url: "https://youtube.com/@derekgembus", icon: "youtube" },
    { platform: "Medium", url: "https://medium.com/@derekgembus", icon: "medium" },
    { platform: "GitHub", url: "https://github.com/derekgembus", icon: "github" },
  ],
};

export const derekProjects: Project[] = [
  {
    id: "1",
    title: "Automated SSL Lifecycle Management | Namecheap",
    subtitle: "DevOps & Automation",
    description:
      "Engineered a robust automation solution for SSL certificate lifecycle management using Namecheap API, reducing manual overhead and ensuring zero-downtime certificate renewals across multiple domains.",
    imageUrl: "/images/projects/ssl-lifecycle.jpg",
    linkUrl: "/derekgembus/automated-ssl-lifecycle",
    tags: ["Python", "API", "DevOps"],
  },
  {
    id: "2",
    title: "Custom WordPress Theme Development & Full-Cycle",
    subtitle: "Web Development",
    description:
      "Executed a complete digital overhaul, migrating a legacy system to a modern WordPress architecture with custom theme development, responsive design, and SEO optimization.",
    imageUrl: "/images/projects/wordpress-theme.jpg",
    linkUrl: "/derekgembus/custom-wordpress",
    tags: ["WordPress", "PHP", "CSS"],
  },
  {
    id: "3",
    title: "Discord Music Bot | High-Fidelity Audio Streaming",
    subtitle: "Bot Development",
    description:
      "Developed a robust, self-hosted music bot for Discord communities with high-fidelity audio streaming, queue management, and multi-server support.",
    imageUrl: "/images/projects/discord-bot.jpg",
    linkUrl: "/derekgembus/discord-music-bot",
    tags: ["C#", "Discord", "Audio"],
  },
  {
    id: "4",
    title: "End-to-End Web Development & Digital Integration",
    subtitle: "Full Stack",
    description:
      "End-to-End Web Development & Digital Integration — Startup Road, building modern web applications with responsive design, API integrations, and deployment automation.",
    imageUrl: "/images/projects/e2e-webdev.jpg",
    linkUrl: "/derekgembus/e2e-webdev",
    tags: ["React", "NextJS", "SQL"],
  },
];

export const derekExperience: Experience[] = [
  {
    id: "1",
    company: "Freelance | Self-Employed",
    role: "Artificial Intelligence Specialist",
    startDate: "Mar 2026",
    endDate: "Present",
    duration: "2 months",
    location: "",
    current: true,
  },
  {
    id: "2",
    company: "Freelance | Self-Employed",
    role: "Freelance Software Developer",
    startDate: "Feb 2022",
    endDate: "Present",
    duration: "4 years 3 months",
    location: "Cleveland, Ohio, United States",
  },
  {
    id: "3",
    company: "Marketing Communication Resource, Inc",
    role: "Programming Analyst/Data Engineer",
    startDate: "Apr 2022",
    endDate: "Apr 2024",
    duration: "2 years",
    location: "Willoughby, Ohio, United States",
  },
  {
    id: "4",
    company: "Metro Meter Service, Inc",
    role: "Water Meter Technician",
    startDate: "Jan 2008",
    endDate: "Mar 2022",
    duration: "14 years 2 months",
    location: "United States",
  },
  {
    id: "5",
    company: "Blockbuster",
    role: "Customer Service Representative",
    startDate: "Aug 2001",
    endDate: "Apr 2008",
    duration: "6 years 8 months",
    location: "United States",
  },
];

export const derekEducation: Education[] = [
  {
    id: "1",
    institution: "Cuyahoga Community College",
    degree: "Certificate",
    field: "Computer Software Engineering",
    year: "2021",
  },
];

export const derekCertifications: Certification[] = [
  {
    id: "1",
    name: "Google IT Support Professional Specialization Certificate",
    issuer: "Google",
    startDate: "Jun 2024",
    expiryDate: undefined,
  },
  {
    id: "2",
    name: "System Administration and IT Infrastructure Services",
    issuer: "Google",
    startDate: "Jun 2024",
    expiryDate: undefined,
  },
  {
    id: "3",
    name: "IT Security: Defense Against The Digital Dark Arts",
    issuer: "Google",
    startDate: "Jun 2024",
    expiryDate: undefined,
  },
  {
    id: "4",
    name: "Operating Systems and You: Becoming a Power User",
    issuer: "Google",
    startDate: "Jun 2024",
    expiryDate: undefined,
  },
  {
    id: "5",
    name: "Technical Support Fundamentals",
    issuer: "Google",
    startDate: "May 2024",
    expiryDate: undefined,
  },
];