import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SceneRenderer } from "@/components/three/SceneRenderer";
import { ProjectCard3D } from "@/components/three/ProjectCard3D";
import { projects, type Project } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="eyebrow">Selected Work</span>
        <h2 className="section-title">Recent projects</h2>
        <p className="section-sub">
          Full-stack builds from this placement cycle, each shipped as a complete, working system
          rather than a scaffold.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <GlassCard
              key={project.id}
              className="project-card"
              role="button"
              tabIndex={0}
              onClick={() => setActiveProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              aria-label={`View details for ${project.title}`}
            >
              <div className="project-card-canvas">
                <SceneRenderer cameraPosition={[0, 0, 3]}>
                  <ProjectCard3D color={project.color} reducedMotion={reducedMotion} />
                </SceneRenderer>
              </div>

              <div className="project-card-body">
                <div className="project-meta">
                  <span className="project-index">0{index + 1}</span>
                  <span className="project-status">{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live demo →
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Source code →
                    </a>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="glass modal-content"
            style={{ position: "relative" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close project details"
              onClick={() => setActiveProject(null)}
            >
              ✕
            </button>
            <span className="project-status" style={{ marginBottom: 12, display: "inline-block" }}>
              {activeProject.status}
            </span>
            <h3 id="modal-title" style={{ marginBottom: 12 }}>
              {activeProject.title}
            </h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>
              {activeProject.description}
            </p>
            <div className="project-tags" style={{ marginBottom: 24 }}>
              {activeProject.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="project-links" style={{ borderTop: "none", paddingTop: 0 }}>
              {activeProject.liveUrl && (
                <a href={activeProject.liveUrl} target="_blank" rel="noreferrer">
                  Live demo →
                </a>
              )}
              {activeProject.repoUrl && (
                <a href={activeProject.repoUrl} target="_blank" rel="noreferrer">
                  Source code →
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
