'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Dialog as Primitive } from '@base-ui/react/dialog';
import {
  DialogPortal,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { ArrowUpRight, Code2, X } from 'lucide-react';
import type { Project } from '../data/projects';

export const modalSpring = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 25,
};

function ProjectAction({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  const valid = href && /^https:\/\//i.test(href);
  return valid ? (
    <a
      className="case-action"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  ) : (
    <button
      type="button"
      className="case-action"
      disabled
      title="Link not yet provided"
    >
      {children}
      <span className="text-xs opacity-60">Not linked</span>
    </button>
  );
}

/** Base UI supplies the React body portal, focus trap, scroll lock, Escape and outside-click dismissal. */
export function ProjectModal({
  project,
  open,
  onExitComplete,
  sharedLayout = true,
  returnFocus,
}: {
  project: Project;
  open: boolean;
  onExitComplete: () => void;
  sharedLayout?: boolean;
  returnFocus?: React.RefObject<HTMLElement | null>;
}) {
  const reduce = useReducedMotion();
  return (
    <DialogPortal keepMounted>
      <AnimatePresence onExitComplete={onExitComplete}>
        {open && (
          <motion.div
            key="case-layer"
            className="case-layer fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
            layoutRoot
          >
            <Primitive.Backdrop
              render={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.2 }}
                />
              }
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />
            <Primitive.Popup
              initialFocus
              finalFocus={() => returnFocus?.current ?? true}
              className="case-popup relative z-10 w-full max-w-4xl outline-none"
              render={
                <motion.div
                  layoutId={
                    !sharedLayout || reduce
                      ? undefined
                      : `project-${project.id}`
                  }
                  style={{ borderRadius: 24 }}
                  transition={reduce ? { duration: 0 } : modalSpring}
                />
              }
            >
              <motion.div
                initial={{ scale: reduce ? 1 : 0.85, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  transition: reduce ? { duration: 0 } : modalSpring,
                }}
                exit={{
                  scale: reduce ? 1 : 0.96,
                  opacity: 0,
                  transition: { duration: reduce ? 0 : 0.18 },
                }}
              >
                <motion.div
                  layoutScroll
                  className="case-scroll max-h-[85svh] overflow-y-auto overscroll-contain p-6 sm:p-10"
                  style={{ borderRadius: 24 }}
                >
                  <div className="mb-5 flex items-center justify-between gap-5">
                    <span
                      className="case-eyebrow"
                      style={{ color: project.accent }}
                    >
                      {project.category}
                    </span>
                    <DialogClose
                      className="case-close shrink-0"
                      aria-label="Close project case study"
                    >
                      <X size={21} />
                    </DialogClose>
                  </div>
                  <DialogTitle
                    render={
                      <motion.h2
                        layoutId={
                          !sharedLayout || reduce
                            ? undefined
                            : `title-${project.id}`
                        }
                        className="case-title"
                      />
                    }
                  >
                    {project.name}
                  </DialogTitle>
                  <DialogDescription className="case-description mt-4 text-base leading-7 text-slate-300">
                    {project.title}
                  </DialogDescription>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.skills.map((skill) => (
                      <span className="case-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="case-sections mt-8 grid gap-7">
                    <section>
                      <h3>01 / Problem</h3>
                      <p>{project.problem}</p>
                    </section>
                    <section>
                      <h3>02 / Architecture &amp; Stack</h3>
                      <p>{project.architecture}</p>
                      <ol className="case-flow mt-5 flex flex-wrap gap-2">
                        {project.flow.map((step, i) => (
                          <li key={step}>
                            <span>{String(i + 1).padStart(2, '0')}</span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </section>
                    <section>
                      <h3>03 / Key Innovation</h3>
                      <p>{project.innovation}</p>
                    </section>
                    <section>
                      <h3>04 / Metrics / Impact</h3>
                      {project.metrics && (
                        <div className="case-metrics my-5 grid grid-cols-3 gap-3">
                          {project.metrics.map(([value, label]) => (
                            <div key={label}>
                              <strong style={{ color: project.accent }}>
                                {value}
                              </strong>
                              <span>{label}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <p>{project.outcome}</p>
                    </section>
                  </div>
                  <p className="mt-7 text-xs leading-6 text-slate-400">
                    {project.date} · Team of 4 · Mentor: {project.mentor}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                    <ProjectAction href={project.demoUrl}>
                      Live Demo / Video Walkthrough
                    </ProjectAction>
                    <ProjectAction href={project.githubUrl}>
                      <Code2 size={16} />
                      GitHub Repository
                    </ProjectAction>
                  </div>
                </motion.div>
              </motion.div>
            </Primitive.Popup>
          </motion.div>
        )}
      </AnimatePresence>
    </DialogPortal>
  );
}
