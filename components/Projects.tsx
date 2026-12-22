"use client";

import { useState } from "react";
import ProjectCard, { type Project } from "./ProjectCard";

const filters = ["All projects", "Web", "Mobile", "Desktop", "Database"] as const;

export default function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All projects");
  const visible = filter === "All projects" ? projects : projects.filter(project => project.category === filter);
  return <>
    <div className="filters" role="group" aria-label="Filter projects">
      {filters.map(category => <button type="button" key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <div className="project-grid">{visible.map(project => <ProjectCard key={project.title} project={project} />)}</div>
  </>;
}
