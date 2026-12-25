import { FaNode, FaRobot, FaLink, FaPython, FaRecycle, FaUserGraduate, FaGitAlt, FaShieldAlt, FaEye, FaReact, FaShoppingBasket, FaFileAlt } from "react-icons/fa";
import { SiArduino, SiMongodb, SiNextdotjs, SiHono, SiCloudflare, SiPostgresql, SiExpo, SiSupabase, SiTypescript, SiTailwindcss, SiExpress, SiMysql } from "react-icons/si";
import type { project } from "./types/project.js";

export const ProjectData: project[] = [
  {
    project_id: 1,
    project_title: "Creator Link",
    project_tag: "Web App · Live",
    project_description:
      "A creator-focused platform that lets creators bring all their links, content and audience into one clean, shareable page. Built for speed, a polished user experience and a responsive interface on every device.",
    project_link: "https://creator-link.app",
    project_link_label: "creator-link.app",
    project_image: "/creator-link.png",
    highlights: ["Live in production", "Responsive UI", "Fast & SEO-friendly"],
    icon: FaLink,
    accent: "from-violet-500 via-fuchsia-500 to-indigo-500",
    technology: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Hono", icon: SiHono },
      { name: "Cloudflare Workers", icon: SiCloudflare },
      { name: "Neon Postgres", icon: SiPostgresql },
      { name: "Better Auth", icon: FaShieldAlt },
    ],
  },
  {
    project_id: 2,
    project_title: "Waste Management Robot",
    project_tag: "Robotics · Hardware + Software",
    project_description:
      "An autonomous robotics project that helps automate waste collection and segregation, reducing manual handling and promoting cleaner, smarter environments. We built the robot arm from scratch, combining sensors, control logic and a YOLO object-detection model to detect and sort waste.",
    project_github: "https://github.com/Mrcoder1915/Waste-management",
    highlights: ["Robot arm built from scratch", "Autonomous operation", "YOLO waste detection & sorting", "Sensor-driven control"],
    icon: FaRobot,
    accent: "from-emerald-400 via-teal-500 to-cyan-500",
    technology: [
      { name: "Robotics", icon: FaRobot },
      { name: "Arduino", icon: SiArduino },
      { name: "Python", icon: FaPython },
      { name: "YOLO", icon: FaEye },
      { name: "Recycling", icon: FaRecycle },
    ],
  },
  {
    project_id: 4,
    project_title: "Presyo",
    project_tag: "Mobile App · React Native",
    project_description:
      "A mobile app that shows daily palengke prices by city and municipality in the Philippines, combining the Department of Agriculture's published prices with reports from people at the market. Available in Tagalog and English, and built for budget Android phones and patchy data.",
    project_github: "https://github.com/Mrcoder1915/Presyo",
    project_screenshots: ["/presyo/prices.png", "/presyo/reference.png", "/presyo/towns.png"],
    highlights: ["Location-based prices", "Offline support", "Price reports with photo proof", "Tagalog & English"],
    icon: FaShoppingBasket,
    accent: "from-lime-500 via-green-600 to-emerald-700",
    technology: [
      { name: "React Native", icon: FaReact },
      { name: "Expo", icon: SiExpo },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Supabase", icon: SiSupabase },
      { name: "PostGIS", icon: SiPostgresql },
    ],
  },
  {
    project_id: 5,
    project_title: "Plainfit",
    project_tag: "Web App · AI Resume Builder",
    project_description:
      "A resume builder that creates clean resumes applicant tracking systems can read. Match a resume to a job post, get AI writing help and download it as a PDF, with or without an account.",
    project_github: "https://github.com/Mrcoder1915/Resume-generator",
    project_image: "/plainfit.png",
    highlights: ["ATS-friendly PDF export", "Job post matching", "AI writing help", "Guest mode & account sync"],
    icon: FaFileAlt,
    accent: "from-lime-300 via-slate-600 to-slate-900",
    technology: [
      { name: "React", icon: FaReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Node.js", icon: FaNode },
      { name: "Express", icon: SiExpress },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    project_id: 3,
    project_title: "University Enrollment & Admission System",
    project_tag: "Web App · Lead Developer",
    project_description:
      "A web-based enrollment and admission system for universities. I led development, handling system architecture, frontend-backend integration, and team code merging with Git and GitHub.",
    project_link: "https://enrollment-system-99zs.vercel.app/",
    project_link_label: "enrollment-system",
    project_github: "https://github.com/Mrcoder1915/enrollment-system",
    project_image: "/enrollment.png",
    highlights: ["Lead developer", "System architecture", "Team collaboration"],
    icon: FaUserGraduate,
    accent: "from-amber-400 via-orange-500 to-rose-500",
    technology: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Node.js", icon: FaNode },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Git", icon: FaGitAlt },
    ],
  },
];
