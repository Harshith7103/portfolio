"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import ProjectArt from "@/components/ProjectArt";
import { useWorkFilter } from "@/components/WorkFilter";
import { links, projects, type Project } from "@/data/portfolio";

const allTags = [...new Set(projects.flatMap((project) => project.tags))];

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => <li key={item}><span className="tag">{item}</span></li>)}
    </ul>
  );
}

export default function Projects() {
  const { filter, setFilter } = useWorkFilter();
  const [selected, setSelected] = useState<Project>(projects[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = projects.filter((project) => !filter || project.tags.includes(filter));

  const open = (project: Project) => {
    setSelected(project);
    dialog.current?.showModal();
  };

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by technology">
        {[null, ...allTags].map((tag) => (
          <button type="button" key={tag ?? "all"} aria-pressed={filter === tag} onClick={() => setFilter(tag)}>
            {tag ?? "All"}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        Showing {visible.length} of {projects.length} projects
      </p>

      <div className="project-grid">
        {visible.map((project) => (
          <article
            className="card project"
            key={project.title}
            style={{ viewTransitionName: `project-${projects.indexOf(project)}` }}
          >
            <ProjectArt kind={project.art} />
            <div className="project-body">
              <h3>{project.title}</h3>
              <p className="stack">{project.tags.join(", ")}</p>
              <p className="muted">{project.summary}</p>
              <div className="project-foot">
                <button
                  type="button"
                  className="details"
                  aria-haspopup="dialog"
                  aria-label={`View details: ${project.title}`}
                  onClick={() => open(project)}
                >
                  View details <Icon name="arrow" />
                </button>
                <a
                  className="repo"
                  href={project.url ?? links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={project.url ? `${project.title} code on GitHub` : "My GitHub profile"}
                >
                  <Icon name="github" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="project-dialog-title"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <div className="dialog-body">
          <div className="dialog-head">
            <h3 id="project-dialog-title">{selected.title}</h3>
            <button type="button" className="icon-button" aria-label="Close" onClick={() => dialog.current?.close()}>
              <Icon name="close" />
            </button>
          </div>
          <p className="highlight">
            <strong>{selected.highlight.value}</strong>
            {selected.highlight.label}
          </p>
          <ul className="points">{selected.points.map((point) => <li key={point}>{point}</li>)}</ul>
          <Tags items={selected.tags} />
          {selected.url && (
            <a className="button primary" href={selected.url} target="_blank" rel="noopener noreferrer">View code</a>
          )}
        </div>
      </dialog>
    </>
  );
}
