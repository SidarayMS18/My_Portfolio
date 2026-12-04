export interface Project {
  id: string;
  name: string;
  title: string;
  category: string;
  date: string;
  mentor: string;
  summary: string;
  problem: string;
  architecture: string;
  innovation: string;
  outcome: string;
  skills: string[];
  flow: string[];
  metrics?: [string, string][];
  demoUrl?: string;
  githubUrl?: string;
  accent: string;
}

// Add verified HTTPS destinations to demoUrl and githubUrl when available.
export const projects: Project[] = [
  {
    id: 'repopilot',
    githubUrl: 'https://github.com/SidarayMS18/RepoPilot',
    name: 'RepoPilot',
    title:
      'RepoPilot: Human-in-the-Loop Agentic Software Engineering Assistant',
    category: 'AGENTIC SOFTWARE ENGINEERING',
    date: 'Aug – Sep 2026',
    mentor: 'Prof. Hariprasad',
    accent: '#ffc978',
    summary:
      'An agentic coding assistant that navigates, analyzes, and safely modifies complex codebases, with a developer reviewing every diff.',
    problem:
      'Give a coding agent precise repository context while keeping developers in control of proposed changes and protecting the host machine.',
    architecture:
      'Tree-sitter AST parsing and dependency-graph retrieval run alongside hybrid search that fuses BM25 lexical indexing with semantic vector embeddings to extract exact structural code context. Stateful LangGraph workflows with durable PostgreSQL/SQLite checkpointing run on a FastAPI backend with a React 19 front end, and LLMs are accessed through Groq.',
    innovation:
      'A 3-agent consensus coder with abstention declines to patch when the agents disagree, and a reproduction-test loop checks each fix against the failing case. Human-in-the-loop interrupt gates pause execution so a developer reviews every generated diff, and patches are tested in a 6-layer isolated Docker sandbox with prompt-injection defenses.',
    outcome:
      'Combines repository understanding, multi-agent consensus, durable agent state, developer approval, and isolated patch testing in one workflow. Documented in an IEEE-style research paper. Built in a team of four.',
    skills: [
      'LangGraph',
      'Multi-Agent Systems',
      'Tree-sitter',
      'Hybrid Retrieval',
      'FastAPI',
      'React 19',
      'PostgreSQL',
      'Redis',
      'Pydantic',
      'Docker Sandbox',
    ],
    flow: [
      'Parse AST',
      'Hybrid retrieval',
      '3-agent consensus',
      'Reproduction test',
      'Human review',
      'Sandbox tests',
    ],
    metrics: [
      ['3', 'Consensus agents'],
      ['6-layer', 'Docker sandbox'],
      ['IEEE', 'Style paper'],
    ],
  },
  {
    id: 'synthetic-image-detection',
    githubUrl: 'https://github.com/SidarayMS18/DeepfakeImageDetector',
    name: 'Synthetic Image Detection',
    title:
      'Synthetic Image Detection: Hybrid CNN-Attention Deepfake Classifier',
    category: 'COMPUTER VISION · DEEP LEARNING',
    date: 'Aug – Nov 2025',
    mentor: 'Prof. K C Narendra',
    accent: '#c0a1ff',
    summary:
      'An EfficientNet and attention model that distinguishes real images from AI-generated images.',
    problem:
      'Detect synthetic images by combining local visual features with attention-based contextual learning.',
    architecture:
      'An EfficientNet-B0 convolutional backbone feeds a 3-layer, 8-head self-attention encoder. The training pipeline uses Python and PyTorch on more than 100,000 real and synthetic images. A Flask REST API supports image uploads, preprocessing, inference, and confidence-score responses.',
    innovation:
      'Pairs CNN feature extraction with multi-head self-attention. I led model architecture and training, then connected the trained model to a usable inference service.',
    outcome:
      'Reached 95.0% test accuracy and 0.9869 ROC-AUC, with 93.2% synthetic and 96.8% authentic per-class accuracy. Served through a Flask REST inference API.',
    skills: [
      'PyTorch',
      'EfficientNet-B0',
      '8-Head Self-Attention',
      'Flask REST API',
      'Computer Vision',
      'Model Deployment',
      'Python',
    ],
    flow: [
      'Upload image',
      'Preprocess',
      'CNN features',
      'Self-attention',
      'Confidence score',
    ],
    metrics: [
      ['95.0%', 'Test accuracy'],
      ['0.9869', 'ROC-AUC'],
      ['100K+', 'Dataset images'],
    ],
  },
  {
    id: 'documind',
    githubUrl: 'https://github.com/SidarayMS18/DocuMind',
    name: 'DocuMind',
    title: 'DocuMind: AI Document Assistant',
    category: 'DOCUMENT INTELLIGENCE · FULL STACK',
    date: 'Feb – May 2026',
    mentor: 'Prof. Ashwini Kumar Mathur',
    accent: '#80deff',
    summary:
      'A full-stack RAG platform: upload PDFs, ask questions in natural language, and get both answers and finished documents.',
    problem:
      'Help users find information across documents and turn natural-language requests into useful outputs.',
    architecture:
      'PDF ingestion extracts text and builds local vector embeddings. Hybrid search combines FAISS semantic similarity with BM25 keyword matching, and retrieval-augmented generation with LangChain and Azure OpenAI produces answers from the retrieved content. A React.js front end connects users to retrieval and document generation workflows.',
    innovation:
      'Combines hybrid retrieval with customizable output templates for PDF, PowerPoint, and Excel generation. AES-256 encryption and comprehensive monitoring support secure, reliable document handling.',
    outcome:
      'Generates PDF, PPTX, and XLSX files from natural-language requests. Shipped as a live deployment accessible to users.',
    metrics: [
      ['3', 'Output formats'],
      ['AES-256', 'Encryption'],
      ['Live', 'Deployment'],
    ],
    skills: [
      'Azure OpenAI',
      'LangChain',
      'FAISS',
      'BM25 Hybrid Search',
      'AES-256 Encryption',
      'React.js',
    ],
    flow: [
      'Ingest PDFs',
      'Embed & index',
      'Hybrid search',
      'Ground response',
      'Generate files',
    ],
  },
  {
    id: 'smartbin',
    name: 'IoT SmartBin',
    title: 'IoT Based SmartBin',
    category: 'EMBEDDED SYSTEMS · IOT',
    date: 'Jun – Jul 2025',
    mentor: 'Prof. Veena S',
    accent: '#85e8c0',
    summary:
      'An Arduino-powered prototype for contactless wet, dry, and metallic waste segregation.',
    problem:
      'Automate waste collection and sorting to reduce manual handling and support hygienic operation.',
    architecture:
      'An Arduino Uno runs embedded C++ sensor-processing loops. Sensor inputs determine a waste category, and servo-driven mechanical flaps route the waste into the corresponding compartment.',
    innovation:
      'Connects real-time sensing, classification logic, and actuator control in a functional three-way sorting prototype.',
    outcome:
      'Designed and built a working prototype that separates wet, dry, and metallic waste using real-time sensor loops.',
    skills: [
      'Arduino Uno',
      'Embedded C++',
      'Sensor Processing',
      'Servo Motors',
    ],
    flow: ['Sense waste', 'Classify category', 'Actuate servo', 'Sort waste'],
  },
];

export const competencies = [
  'Python',
  'Machine Learning',
  'Deep Learning',
  'PyTorch',
  'Computer Vision',
  'NLP',
  'RAG',
  'GenAI',
  'Agentic AI',
  'LangGraph',
  'FastAPI',
  'Docker',
];
export const skillCategories = [
  {
    title: 'AI, ML & Agents',
    items: [
      'Python',
      'Machine Learning',
      'Deep Learning',
      'PyTorch',
      'Computer Vision',
      'NLP',
      'RAG',
      'GenAI',
      'LLM Integration',
      'Agentic AI',
      'Multi-Agent Systems',
      'LangChain',
      'LangGraph',
      'Azure OpenAI',
      'EfficientNet-B0',
      'Self-Attention',
    ],
  },
  {
    title: 'Backend, Search & Infra',
    items: [
      'FastAPI',
      'Flask',
      'REST APIs',
      'SQL',
      'PostgreSQL',
      'SQLite',
      'Redis',
      'FAISS',
      'BM25 Search',
      'Vector Embeddings',
      'Hybrid Retrieval',
      'Tree-sitter',
      'Pydantic',
      'Docker',
      'AES-256 Encryption',
    ],
  },
  {
    title: 'Frontend, Embedded & Foundations',
    items: [
      'React.js',
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Data Structures & Algorithms',
      'Problem Solving',
      'Arduino Uno',
      'Embedded C++',
      'Sensor Processing',
      'Servo Motors',
    ],
  },
];

export const achievements = [
  'Authored an IEEE-style research paper on RepoPilot, a human-in-the-loop agentic software engineering assistant.',
  'Achieved 95.0% test accuracy and 0.9869 ROC-AUC with a hybrid EfficientNet-B0 and self-attention deepfake classifier trained on 100,000+ images.',
  'Shipped DocuMind, a full-stack RAG platform with AES-256 encryption, as a live deployment.',
  'Built working prototypes at Smart India Hackathon (SIH) 2025 and the HCL Hackathon.',
];

export interface Certification {
  name: string;
  provider: string;
  date: string;
  note: string;
  skills: string[];
  verifyUrl?: string;
}

export const certifications: Certification[] = [
  {
    name: 'Agentic AI',
    provider: 'DeepLearning.AI',
    date: 'Mar 2026',
    note: 'Andrew Ng’s intermediate course (about 10 hours). Supports hands-on work building agentic systems such as RepoPilot.',
    skills: ['Agentic AI', 'AI Agents', 'LLM Agents'],
  },
  {
    name: 'Unity Essentials',
    provider: 'Unity Technologies',
    date: 'Aug 2026',
    note: 'Unity Editor fundamentals and real-time 3D.',
    skills: ['Unity', 'Unity Editor', 'Real-Time 3D'],
    verifyUrl:
      'https://www.credly.com/badges/205a7bc7-5bef-45b2-a203-23795119c43d/public_url',
  },
  {
    name: 'Network Security',
    provider: 'IBM SkillsBuild',
    date: 'Jan 2026',
    note: 'Securing networks and protecting data in transit.',
    skills: ['Network Security', 'Networking Fundamentals', 'Cybersecurity'],
  },
  {
    name: 'Getting Started with Cisco Packet Tracer',
    provider: 'Cisco Networking Academy',
    date: 'Jan 2026',
    note: 'Building and simulating network topologies in Packet Tracer.',
    skills: ['Cisco Packet Tracer', 'Network Simulation'],
  },
  {
    name: 'Big Data Foundations (Level 1 & 2)',
    provider: 'IBM',
    date: 'Feb 2025',
    note: 'IBM skill badges for big data concepts and data processing.',
    skills: ['Big Data', 'Data Processing'],
    verifyUrl:
      'https://www.credly.com/badges/78d8b463-d53d-4ba5-9d54-860b01714cec/public_url',
  },
  {
    name: 'Hadoop Foundations (Level 1)',
    provider: 'IBM',
    date: 'Feb 2025',
    note: 'IBM skill badge for the Hadoop ecosystem.',
    skills: ['Hadoop', 'Big Data'],
    verifyUrl:
      'https://www.credly.com/badges/ae01510f-bd02-4e23-b8d5-26a7056a00fc/public_url',
  },
];
