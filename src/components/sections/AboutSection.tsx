import { Button } from "@/components/ui/Button";

const SKILL_GROUPS = [
  { title: "Languages", skills: ["Java", "Python", "C", "JavaScript"] },
  { title: "Frontend", skills: ["React.js", "HTML", "CSS", "JavaScript"] },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs", "JWT Authentication"],
  },
  { title: "Databases", skills: ["MongoDB", "MongoDB Atlas", "SQL"] },
  { title: "Security & Tools", skills: ["SIEM Basics", "Threat Detection", "Cryptography", "Git", "GitHub", "Postman"] },
];

const TIMELINE = [
  {
    date: "2026",
    title: "SENTINEL-IDS",
    detail: "Intrusion Detection System trained on NSL-KDD, KDD Cup 99, and UNSW-NB15 datasets.",
  },
  {
    date: "Sep – Dec 2025",
    title: "AI Social Media Auto Scheduler",
    detail: "Full-stack scheduler with AI-assisted content generation across social platforms.",
  },
  {
    date: "May – Aug 2025",
    title: "Job Tracker",
    detail: "Full-stack job application tracker — Node.js, Express, MongoDB Atlas.",
  },
  {
    date: "2023 – Present",
    title: "B.Tech CSE — Cyber Security",
    detail: "Pranveer Singh Institute of Technology, Kanpur (AKTU).",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <span className="eyebrow">About</span>
        <h2 className="section-title">Background</h2>

        <div className="about-grid">
          <div>
            <div className="about-bio">
              <p>
                I'm a Computer Science student specializing in Cyber Security at Pranveer Singh
                Institute of Technology, Kanpur, seeking to apply my skills in software
                development, full-stack engineering, and security systems.
              </p>
              <p>
                My work spans full-stack MERN applications — job tracking, AI-assisted content
                tools — as well as network security projects like an intrusion detection system
                trained on real benchmark traffic datasets. I'm eager to contribute to
                innovative projects and deliver impactful, production-ready solutions.
              </p>
              <Button
                as="a"
                href="/resume/Aditya_Yadav_Resume.pdf"
                download
                variant="primary"
                style={{ marginTop: 8 }}
              >
                Download résumé ↓
              </Button>
            </div>

            <span className="label-mono" style={{ marginTop: 40 }}>
              Technical Skills
            </span>
            <div className="skill-groups">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title}>
                  <div className="skill-group-title">{group.title}</div>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <span className="label-mono" style={{ marginTop: 40 }}>
              Achievements
            </span>
            <div className="skill-tags">
              <span>Oracle Certified</span>
              <span>100+ LeetCode problems solved</span>
            </div>
          </div>

          <div>
            <span className="label-mono">Education &amp; Milestones</span>
            <ol className="timeline">
              {TIMELINE.map((item) => (
                <li className="timeline-item" key={item.title}>
                  <span className="timeline-date">{item.date}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
