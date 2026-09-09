'use client';
import { projects, skillCategories } from '../data/projects';
import { openProject } from '../project-events';
import { ArrowUpRight } from 'lucide-react';

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16">
      <p className="case-eyebrow mb-3 text-sky-300">TECHNICAL TOOLKIT</p>
      <h2 className="section-title mb-9">Skills, grounded in projects.</h2>
      <div className="grid gap-5 lg:grid-cols-3">
        {skillCategories.map((category, i) => (
          <article
            key={category.title}
            className="skill-category rounded-2xl border border-white/10 p-7"
          >
            <span className="case-eyebrow text-slate-400">0{i + 1}</span>
            <h3 className="mb-6 mt-3 text-xl font-medium text-slate-100">
              {category.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <li key={skill} className="case-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <h3 className="mb-5 mt-10 text-xl font-medium text-slate-100">
        The complete project stacks
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article
            className="project-skill-map rounded-xl border border-white/10 p-6"
            key={project.id}
          >
            <button
              className="mb-4 flex items-center gap-3 text-base font-medium"
              style={{ color: project.accent }}
              onClick={(event) => openProject(project.id, event.currentTarget)}
            >
              {project.name}
              <ArrowUpRight size={16} />
            </button>
            <ul className="flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <li className="case-tag" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
