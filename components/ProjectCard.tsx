"use client";

import Image from "next/image";
import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { TechTag } from "./TechTag";

export interface Project {
  category: "Web" | "Mobile" | "Desktop" | "Database";
  title: string;
  description: string;
  tags: string[];
  year: string;
  githubUrl?: string;
  images?: string[];
  image?: string;
}

export default function ProjectCard({ project }: { project: Project }) {
  const images = project.images?.length ? project.images : project.image ? [project.image] : [];
  const [active, setActive] = useState(0);

  return (
    <article className="panel project-card"
      onPointerMove={({ currentTarget, pointerType, clientX, clientY }) => {
        if (pointerType !== "mouse" || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
        const bounds = currentTarget.getBoundingClientRect();
        currentTarget.style.setProperty("--tilt-x", `${(0.5 - (clientY - bounds.top) / bounds.height) * 6}deg`);
        currentTarget.style.setProperty("--tilt-y", `${((clientX - bounds.left) / bounds.width - 0.5) * 6}deg`);
      }}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--tilt-x");
        currentTarget.style.removeProperty("--tilt-y");
      }}>
      {images.length > 0 && (
        <div className="project-gallery" role="group" aria-label={`${project.title} screenshots`}>
          <div className="project-image" key={images[active]}>
            <Image src={images[active]} alt={`${project.title} screenshot ${active + 1}`} fill sizes="(max-width: 650px) 94vw, (max-width: 1050px) 46vw, 360px" />
          </div>
          <a className="icon-button screenshot-link" href={images[active]} target="_blank" rel="noreferrer" aria-label="Open full-size screenshot"><FiArrowUpRight /></a>
          {images.length > 1 && <div className="gallery-controls">
            <button type="button" className="icon-button" aria-label="Previous screenshot"
              onClick={() => setActive((active + images.length - 1) % images.length)}><FiArrowLeft /></button>
            <span aria-live="polite">{active + 1} / {images.length}</span>
            <button type="button" className="icon-button" aria-label="Next screenshot"
              onClick={() => setActive((active + 1) % images.length)}><FiArrowRight /></button>
          </div>}
        </div>
      )}
      <div className="project-body">
        <p className="meta">{project.category} <span>·</span> {project.year}</p>
        <h3>{project.title}</h3>
        <details>
          <summary>Project details</summary>
          <p>{project.description}</p>
        </details>
        <div className="tags">{project.tags.map(tag => <TechTag key={tag} name={tag} />)}</div>
        {project.githubUrl && <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight /></a>}
      </div>
    </article>
  );
}
