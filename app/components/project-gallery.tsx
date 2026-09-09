'use client';
import { useState, useRef, useEffect } from 'react';
import type { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Cpu, FileText, ScanEye, Terminal } from 'lucide-react';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { projects, type Project } from '../data/projects';
import { ProjectModal, modalSpring } from './project-modal';
import { PROJECT_OPEN_EVENT, type OpenProjectDetail } from '../project-events';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const actions = useRef<DialogPrimitive.Root.Actions | null>(null);
  const reduce = useReducedMotion();
  const [sceneSource, setSceneSource] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const handle = (event: Event) => {
      const detail = (event as CustomEvent<OpenProjectDetail>).detail;
      if (detail.id !== project.id) return;
      opener.current = detail.opener;
      setSceneSource(true);
      setOpen(true);
    };
    window.addEventListener(PROJECT_OPEN_EVENT, handle);
    return () => window.removeEventListener(PROJECT_OPEN_EVENT, handle);
  }, [project.id]);
  const Icon = [Terminal, ScanEye, FileText, Cpu][index];
  return (
    <Dialog
      open={open}
      actionsRef={actions}
      onOpenChange={(next, details) => {
        if (!next) details.preventUnmountOnClose();
        setOpen(next);
      }}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ delay: reduce ? 0 : index * 0.06, duration: 0.35 }}
      >
        <DialogTrigger
          onClick={() => {
            setSceneSource(false);
            opener.current = null;
          }}
          className="case-card relative flex h-full w-full flex-col text-left"
          render={
            <motion.button
              layoutId={reduce ? undefined : `project-${project.id}`}
              transition={reduce ? { duration: 0 } : modalSpring}
              style={{ borderRadius: 24 }}
            />
          }
        >
          <div
            className="case-art mb-7 w-full overflow-hidden rounded-xl"
            style={{ color: project.accent }}
            aria-hidden="true"
          >
            <div className="case-orbit" />
            <div className="case-orbit second" />
            <Icon size={50} strokeWidth={1} />
            <span className="case-art-label">
              {
                [
                  'HUMAN → AGENT → REVIEW',
                  'CNN → ATTENTION → INFERENCE',
                  'INGEST → RETRIEVE → GENERATE',
                  'SENSE → CLASSIFY → SORT',
                ][index]
              }
            </span>
          </div>
          <div className="mb-4 flex w-full items-center justify-between gap-4">
            <span className="case-eyebrow" style={{ color: project.accent }}>
              0{index + 1} / {project.category}
            </span>
            <ArrowUpRight size={19} className="shrink-0 text-slate-400" />
          </div>
          <motion.h3
            layoutId={reduce ? undefined : `title-${project.id}`}
            className="case-title"
          >
            {project.name}
          </motion.h3>
          <p className="mt-4 text-base leading-7 text-slate-300">
            {project.summary}
          </p>
          <div className="mb-7 mt-5 flex flex-wrap gap-2">
            {project.skills.slice(0, 4).map((skill) => (
              <span className="case-tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
          <span
            className="mt-auto text-sm font-medium"
            style={{ color: project.accent }}
          >
            Read case study <span aria-hidden="true">↗</span>
          </span>
        </DialogTrigger>
      </motion.div>
      <ProjectModal
        project={project}
        open={open}
        sharedLayout={!sceneSource}
        returnFocus={opener}
        onExitComplete={() => actions.current?.unmount()}
      />
    </Dialog>
  );
}

export function ProjectGallery() {
  return (
    <section id="projects" className="project-grid-section scroll-mt-24 py-20">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="case-eyebrow mb-3 text-sky-300">SELECTED ENGINEERING</p>
          <h2 className="section-title">Ideas, built into systems.</h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-slate-400">
          Four projects across agentic software, deep learning, document
          intelligence, and embedded systems.
        </p>
      </div>
      <LayoutGroup id="portfolio-projects">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </LayoutGroup>
    </section>
  );
}
