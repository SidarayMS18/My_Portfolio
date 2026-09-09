import {
  ArrowUpRight,
  Mail,
  ExternalLink,
  GraduationCap,
  Code2,
} from 'lucide-react';
import { projects as allProjects } from './data/projects';
// Legacy role views retain their established project ordering.
export const projects = [
  allProjects[0],
  allProjects[2],
  allProjects[1],
  allProjects[3],
];
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  );
}
export function ProjectDetails({
  indices = [0, 1, 2, 3],
}: {
  indices?: number[];
}) {
  return (
    <div className="project-list">
      {indices.map((index) => {
        const p = projects[index];
        return (
          <article className="project" key={p.name}>
            <div className="project-meta">
              <span>{p.category}</span>
              <span>{p.date}</span>
            </div>
            <h3>{p.name}</h3>
            <p className="project-summary">{p.summary}</p>
            {p.metrics && (
              <div className="metrics">
                {p.metrics.map(([n, l]) => (
                  <div key={l}>
                    <strong>{n}</strong>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="pipeline" aria-label="System workflow">
              {p.flow.map((s, i) => (
                <span key={s}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  {s}
                </span>
              ))}
            </div>
            <details>
              <summary>
                Read architecture & outcomes <span>+</span>
              </summary>
              <div className="project-detail">
                <h4>The problem</h4>
                <p>{p.problem}</p>
                <h4>How it works</h4>
                <p>{p.architecture}</p>
                <h4>Outcome</h4>
                <p>{p.outcome}</p>
                <p className="project-meta">Team of 4 · Mentor: {p.mentor}</p>
              </div>
            </details>
            <Tags items={p.skills} />
          </article>
        );
      })}
    </div>
  );
}
export function About() {
  return (
    <>
      <div className="profile-monogram" aria-hidden="true">
        SM<span>.</span>
      </div>
      <h3>Sidaray M S</h3>
      <p>
        I’m a Computer Science undergraduate at RV University, specializing in
        Artificial Intelligence and Machine Learning. I enjoy taking a problem
        from an idea through model design, backend architecture, and a usable
        interface.
      </p>
      <p>
        My work spans agentic coding assistants, document intelligence, deepfake
        detection, and embedded systems. I’m exploring software engineering,
        AI/ML, and full-stack development opportunities.
      </p>
      <div className="info-block">
        <h4>Beyond the classroom</h4>
        <p>
          Built working prototypes at Smart India Hackathon (SIH) 2025 and the
          HCL Hackathon, applying AI/ML in time-constrained team settings.
        </p>
        <p>
          I enjoy coding personal projects, solving problems on coding
          platforms, and reading.
        </p>
      </div>
      <h4>Languages</h4>
      <Tags items={['Kannada', 'English', 'Hindi']} />
      <Education />
    </>
  );
}
export function Education() {
  return (
    <div className="education">
      <h3>
        <GraduationCap size={24} /> Education
      </h3>
      {[
        [
          '2023 — 2027',
          'RV University',
          'B.Tech. · Computer Science & Engineering',
          'Artificial Intelligence and Machine Learning',
        ],
        [
          '2023',
          'Konnur Science PU College',
          'Yallatti, Bagalkot · PUE Karnataka',
          'Class XII',
        ],
        [
          '2021',
          'Government High School (R.M.S.A.)',
          'Hebbalatti, Bijapur · KSEEB',
          'Class X',
        ],
      ].map(([date, name, degree, focus]) => (
        <div className="education-item" key={name}>
          <span className="eyebrow">{date}</span>
          <h4>{name}</h4>
          <p>
            {degree}
            <br />
            {focus}
          </p>
        </div>
      ))}
    </div>
  );
}
export function Contact() {
  return (
    <>
      <p>
        For software engineering, AI/ML, and full-stack opportunities, get in
        touch by email or LinkedIn.
      </p>
      <a className="contact-link" href="mailto:sidaraym.btech23@rvu.edu.in">
        <Mail />
        <span>
          <small>EMAIL</small>sidaraym.btech23@rvu.edu.in
        </span>
        <ArrowUpRight />
      </a>
      <a
        className="contact-link"
        href="https://www.linkedin.com/in/sidaraymsarawad18"
        target="_blank"
        rel="noreferrer"
      >
        <ExternalLink />
        <span>
          <small>LINKEDIN</small>Sidaray M S
        </span>
        <ArrowUpRight />
      </a>
      <div className="info-block">
        <h4>Based in Bengaluru, India</h4>
        <p>
          RV University · B.Tech. CSE (AI & ML)
          <br />
          Graduating in 2027
        </p>
      </div>
    </>
  );
}
const paths = [
  {
    intro:
      'I build backend services and agent workflows with a focus on structured context, recoverable state, and safe execution.',
    skills: [
      'Python',
      'FastAPI',
      'Flask',
      'PostgreSQL',
      'SQLite',
      'Redis',
      'Docker',
      'Tree-sitter',
      'Pydantic',
      'Problem solving',
    ],
    indices: [0, 2, 3],
    focus: 'API design · Stateful workflows · Isolated testing',
  },
  {
    intro:
      'I work across computer vision, deep learning, and retrieval-augmented generation, connecting model experiments to usable services.',
    skills: [
      'Python',
      'PyTorch',
      'Deep learning',
      'Computer vision',
      'NLP',
      'RAG',
      'GenAI',
      'FAISS',
      'LangChain',
      'Azure OpenAI',
      'Self-attention',
    ],
    indices: [2, 1, 0],
    focus: 'Model architecture · Training pipelines · Retrieval',
  },
  {
    intro:
      'I connect React interfaces to Python services, retrieval systems, and persistent storage to build complete applications.',
    skills: [
      'React 19',
      'Vite',
      'Python',
      'FastAPI',
      'Flask',
      'PostgreSQL',
      'FAISS',
      'REST APIs',
      'AES-256',
      'Azure OpenAI',
    ],
    indices: [1, 0, 2],
    focus: 'User interfaces · Backend integration · Data security',
  },
];
export function RoleDetails({ index }: { index: number }) {
  const p = paths[index];
  return (
    <>
      <p>{p.intro}</p>
      <div className="info-block">
        <h4>
          <Code2 size={18} /> Focus areas
        </h4>
        <p>{p.focus}</p>
      </div>
      <h4>Technical toolkit</h4>
      <Tags items={p.skills} />
      <h3 className="section-heading">Relevant projects</h3>
      <ProjectDetails indices={p.indices} />
    </>
  );
}
