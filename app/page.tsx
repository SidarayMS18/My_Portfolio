'use client';
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  BrainCircuit,
  Layers3,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ProjectGallery } from './components/project-gallery';
import { Skills } from './components/skills';
import { competencies, projects } from './data/projects';
import { openProject } from './project-events';
import {
  About,
  Achievements,
  Certifications,
  Contact,
  Education,
  RoleDetails,
} from './content';
import Space from './space';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
export function Panel({
  title,
  description,
  children,
  className = '',
  label,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
  label: React.ReactNode;
}) {
  return (
    <Sheet>
      <SheetTrigger className={className}>{label}</SheetTrigger>
      <SheetContent className="detail-panel">
        <div className="eyebrow">SIDARAY / EXPLORE</div>
        <SheetTitle className="panel-title">{title}</SheetTitle>
        <SheetDescription className="panel-description">
          {description}
        </SheetDescription>
        <div className="panel-body">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
export default function Home() {
  const [paused, setPaused] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <main
        className={
          paused
            ? 'portfolio systems-portfolio paused'
            : 'portfolio systems-portfolio'
        }
      >
        <Space paused={paused} />
        <div className="ambient" aria-hidden="true" />
        <header className="topbar">
          <a className="brand" href="/" aria-label="Sidaray M S home">
            <span className="brand-mark">
              s<span>.</span>
            </span>
            <span>
              Sidaray M S<span className="muted"> / portfolio</span>
            </span>
          </a>
          <nav aria-label="Main navigation">
            <button
              className="motion-switch"
              onClick={() => setPaused(!paused)}
              aria-pressed={paused}
            >
              MOTION <span>{paused ? 'OFF' : 'ON'}</span>
            </button>
            <Panel
              title="About me"
              description="Engineering across intelligence and interfaces."
              label="About"
            >
              <About />
            </Panel>
            <Panel
              title="Let’s build something."
              description="Ideas, opportunities, and good conversations."
              label={
                <>
                  Let’s connect <ArrowUpRight size={16} />
                </>
              }
            >
              <Contact />
            </Panel>
          </nav>
        </header>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span /> OPEN TO FULL-TIME AI/ML · SOFTWARE ENGINEER ROLES
            </div>
            <h1 className="systems-name">
              Sidaray <em>M S</em>
            </h1>
            <p className="systems-role">AI/ML &amp; Systems Engineer</p>
            <p className="systems-summary">
              Deep Learning, RAG Pipelines &amp; Full-Stack Systems
            </p>
            <p className="systems-bio">
              Final-year B.Tech (AI &amp; ML) student at RV University. I
              design, train, and ship AI systems end to end: an agentic
              code-fixing assistant, a live hybrid-search RAG platform, and a
              deepfake detector with 95% accuracy served as an API.
            </p>
            <div className="hero-actions">
              <a
                className="resume-button"
                href="/Sidaray_Sarawad_Resume.pdf"
                download="Sidaray_Sarawad_Resume.pdf"
              >
                Download Resume <ArrowUpRight size={17} />
              </a>
              <a className="projects-button" href="#projects">
                View Projects <ArrowRight size={17} />
              </a>
            </div>
            <ul className="competency-list" aria-label="Core competencies">
              {competencies.map((skill) => (
                <li className="case-tag" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
            <div className="location">
              <MapPin size={14} /> Bengaluru, India <span> / </span> RV
              University ’27
            </div>
          </div>
          <a className="scroll-cue" href="#projects">
            SCROLL TO EXPLORE <ArrowRight size={15} />
          </a>
        </section>
        <nav
          className="scene-project-nav"
          aria-label="Explore the 3D project displays"
        >
          <p>Click a glowing display, or choose a project</p>
          <div>
            {projects.map((project) => (
              <button
                key={project.id}
                id={'scene-open-' + project.id}
                onClick={(event) =>
                  openProject(project.id, event.currentTarget)
                }
                style={{ borderColor: project.accent + '77' }}
              >
                {project.name}
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
        </nav>
        <ProjectGallery />
        <Skills />
        <section className="explore" id="disciplines">
          <div className="section-label">
            <span>CHOOSE YOUR PATH / 01 — 03</span>
            <span>Choose a path to explore ↘</span>
          </div>
          <div className="role-grid">
            {[
              {
                title: 'Software engineering',
                short: 'SDE',
                icon: Code2,
                text: 'Reliable systems. Thoughtful architecture.',
              },
              {
                title: 'Artificial intelligence',
                short: 'AI / ML',
                icon: BrainCircuit,
                text: 'Models that learn. Solutions that matter.',
              },
              {
                title: 'Full-stack development',
                short: 'FSD',
                icon: Layers3,
                text: 'From the first interaction to the last API.',
              },
            ].map((r, i) => (
              <Panel
                key={r.short}
                title={r.title}
                description={r.text}
                className={'role-card role-' + i}
                label={
                  <>
                    <div className="role-top">
                      <r.icon size={23} />
                      <span>
                        0{i + 1} / {r.short}
                      </span>
                      <ArrowUpRight size={19} />
                    </div>
                    <h2>{r.title}</h2>
                    <p>{r.text}</p>
                    <span className="card-link">
                      Explore skills & projects <ArrowRight size={15} />
                    </span>
                  </>
                }
              >
                <RoleDetails index={i} />
              </Panel>
            ))}
          </div>
        </section>
        <div className="quick-nav">
          <Panel
            title="Education"
            description="A foundation in computer science and a focus on AI."
            label={
              <>
                Education <ArrowUpRight size={15} />
              </>
            }
          >
            <Education />
          </Panel>
          <Panel
            title="Achievements"
            description="Research, results, and shipped work."
            label={
              <>
                Achievements <ArrowUpRight size={15} />
              </>
            }
          >
            <Achievements />
          </Panel>
          <Panel
            title="Certifications"
            description="Courses and verified skill badges."
            label={
              <>
                Certifications <ArrowUpRight size={15} />
              </>
            }
          >
            <Certifications />
          </Panel>
          <Panel
            title="Let’s build something."
            description="Connect with Sidaray."
            label={
              <>
                Contact <ArrowUpRight size={15} />
              </>
            }
          >
            <Contact />
          </Panel>
        </div>
        <footer>
          <span>© 2026 Sidaray M S</span>
          <div>
            <a
              href="https://github.com/SidarayMS18/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ArrowUpRight size={14} />
            </a>
            <a
              href="https://leetcode.com/u/SidarayMS18/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LeetCode <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/sidaraymsarawad18"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <button onClick={() => setPaused(!paused)} aria-pressed={paused}>
              {paused ? <Play size={14} /> : <Pause size={14} />}{' '}
              {paused ? 'Resume motion' : 'Pause motion'}
            </button>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
