export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  color: string; // accent used for the 3D card material
  status: "Shipped" | "In progress" | "Archived";
}

/**
 * Edit this file to update your project list — nothing else in the app
 * needs to change. Replace the placeholder liveUrl/repoUrl values with
 * your real deployment/GitHub links.
 */
export const projects: Project[] = [
  {
    id: "sentinel-ids",
    title: "SENTINEL-IDS",
    description:
      "Intrusion Detection System that identifies abnormal and malicious network traffic patterns in real time. Includes a full data preprocessing and feature extraction pipeline, with models trained and evaluated on NSL-KDD, KDD Cup 99, and UNSW-NB15 benchmark datasets.",
    tags: ["Python", "Machine Learning", "Network Security", "Real-time Monitoring"],
    liveUrl: "https://sentinel-ids.vercel.app/",
    repoUrl: "https://github.com/addi008/SENTINEL-IDS",
    color: "#8b7bff",
    status: "In progress",
  },
  {
    id: "ai-social-scheduler",
    title: "AI Social Media Auto Scheduler",
    description:
      "Full-stack scheduling application for creating, managing, and automatically publishing posts across multiple social platforms, with AI-assisted caption generation and content optimization.",
    tags: ["React", "Node.js", "REST APIs", "JWT Auth", "AI Content Generation"],
    liveUrl: "#",
    repoUrl: "#",
    color: "#6ea8ff",
    status: "Shipped",
  },
  {
    id: "job-tracker",
    title: "Job Tracker",
    description:
      "Full-stack job application tracker for managing applications and monitoring status end to end. RESTful APIs built with Node.js and Express, MongoDB Atlas for storage, and a responsive UI deployed on cloud infrastructure.",
    tags: ["React", "Node.js", "Express", "MongoDB Atlas"],
    liveUrl: "#",
    repoUrl: "#",
    color: "#5fd4a8",
    status: "Shipped",
  },
];
