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
    name: 'RepoPilot',
    title:
      'RepoPilot: Human-in-the-Loop Agentic Software Engineering Assistant',
    category: 'AGENTIC SOFTWARE ENGINEERING',
    date: 'Aug – Sep 2026',
    mentor: 'Prof. Hariprasad',
    accent: '#ffc978',
    summary:
      'A stateful coding assistant that navigates repositories and proposes changes with developer review built in.',
    problem:
      'Give a coding agent precise repository context while keeping developers in control of proposed changes.',
    architecture:
      'Tree-sitter extracts structural context from source code. BM25 lexical search and vector retrieval supply relevant context to LangGraph workflows. FastAPI serves a React 19 interface, with PostgreSQL/SQLite checkpointing to preserve workflow state.',
    innovation:
      'Human-in-the-loop interrupt gates pause execution for review of generated diffs. Proposed patches are tested inside isolated Docker sandboxes before they can affect the host codebase.',
    outcome:
      'Combines repository understanding, durable agent state, developer approval, and isolated patch testing in one engineering workflow. Built in a team of four.',
    skills: [
      'LangGraph',
      'Tree-sitter',
      'BM25 + Vector Retrieval',
      'FastAPI',
      'React 19',
      'PostgreSQL',
      'Docker Sandbox',
    ],
    flow: [
      'Parse AST',
      'Retrieve context',
      'Generate diff',
      'Human review',
      'Sandbox tests',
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
    name: 'DocuMind',
    title: 'DocuMind: AI Document Intelligence Platform',
    category: 'DOCUMENT INTELLIGENCE · FULL STACK',
    date: 'Feb – May 2026',
    mentor: 'Prof. Ashwini Kumar Mathur',
    accent: '#80deff',
    summary:
      'A secure document intelligence platform for hybrid retrieval and natural-language document generation.',
    problem:
      'Help users find information across documents and turn natural-language requests into useful outputs.',
    architecture:
      'PDF ingestion extracts text and creates local vector embeddings. FAISS semantic search and BM25 lexical search provide context to LangChain and Azure OpenAI. A React interface connects users to retrieval and document generation workflows.',
    innovation:
      'Combines hybrid retrieval with customizable output templates for PDF, PowerPoint, and Excel generation. AES-256 encryption and monitoring support secure document handling.',
    outcome:
      'Generates PDF, PPTX, and XLSX files from natural-language requests and connects document search to an accessible, deployed application.',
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
  'PyTorch',
  'Deep Learning',
  'RAG',
  'LangChain',
  'LangGraph',
  'FastAPI',
  'FAISS',
  'Docker',
];
export const skillCategories = [
  {
    title: 'Core ML & Vision',
    items: [
      'Python',
      'PyTorch',
      'EfficientNet',
      'Self-Attention',
      'Computer Vision',
      'RAG',
      'LangChain',
      'LangGraph',
      'Deep Learning',
      'Azure OpenAI',
      'EfficientNet-B0',
      '8-Head Self-Attention',
    ],
  },
  {
    title: 'Backend, Search & Infra',
    items: [
      'FastAPI',
      'Flask',
      'PostgreSQL',
      'Redis',
      'FAISS',
      'BM25 Search',
      'Docker',
      'REST APIs',
      'Tree-sitter',
      'Vector Retrieval',
      'AES-256 Encryption',
      'SQLite',
      'Pydantic',
    ],
  },
  {
    title: 'Frontend & Embedded',
    items: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Embedded C++',
      'Sensor Integration',
      'React 19',
      'Arduino Uno',
      'Servo Motors',
      'Sensor Processing',
    ],
  },
];
