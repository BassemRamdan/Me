export type SkillCategory = {
  id: string;
  label: string;
  icon: string;
  description: string;
  skills: string[];
};

export const SKILLS: SkillCategory[] = [
  {
    id: "dl-nlp",
    label: "Deep Learning & Modern NLP",
    icon: "Layers",
    description:
      "Transformer architectures, multitask heads, cross-lingual code-switching normalization, and subword tokenization.",
    skills: [
      "PyTorch",
      "Transformers (AraBERTv02-Large)",
      "From-Scratch Transformers",
      "Multitask Learning",
      "CNN & FFNN Architectures",
      "WordCharCNN Ablations",
      "Arabizi Lexicon Normalization",
      "TF-IDF & Cosine Similarity",
    ],
  },
  {
    id: "cv",
    label: "Computer Vision & Detection",
    icon: "Eye",
    description:
      "Dense object detection, EXIF-safe letterboxing, zone counting, leakage auditing, and real-time vision.",
    skills: [
      "YOLO11s",
      "Faster R-CNN",
      "OpenCV",
      "MediaPipe",
      "256-bit dHash Leakage Checks",
      "Scene Classification",
      "Data Augmentation",
      "NMS & Zone Analytics",
    ],
  },
  {
    id: "agents-rag",
    label: "Agentic AI & LLM Systems",
    icon: "MessageSquare",
    description:
      "Tool-calling AI agents with deterministic guardrails, ChromaDB RAG citations, and grounded hybrid inference.",
    skills: [
      "Groq Tool Calling",
      "ChromaDB Vector Store",
      "Sentence-Transformers (MiniLM)",
      "BM25 + LLM Hybrid RAG",
      "Policy Guardrails & State Machines",
      "Human-in-the-Loop Confirmation",
      "Boto3 AWS EC2 Automation",
    ],
  },
  {
    id: "ml",
    label: "Machine Learning & Recommenders",
    icon: "Brain",
    description:
      "Leakage-free tabular pipelines, matrix factorization, ranking evaluation, clustering, and classical AI search.",
    skills: [
      "Scikit-learn",
      "XGBoost / LightGBM / CatBoost",
      "SVD Collaborative Filtering",
      "Hybrid Recommendation Engines",
      "PCA, K-Means & K-Medoids",
      "Experta Rule Engines & Fuzzy Logic",
      "Minimax Alpha-Beta & CSP",
    ],
  },
  {
    id: "mlops-backend",
    label: "MLOps, APIs & Full-Stack",
    icon: "Rocket",
    description:
      "Production serving, experiment tracking, automated test suites, and modern responsive AI interfaces.",
    skills: [
      "FastAPI & Pydantic",
      "Next.js 15/16 (App Router)",
      "TypeScript & React 19",
      "Docker & Compose",
      "MLflow Experiment Tracking",
      "Pytest (Automated Testing)",
      "Streamlit Cloud",
      "Git & GitHub CI",
    ],
  },
  {
    id: "programming",
    label: "Languages & Data Engineering",
    icon: "Code2",
    description:
      "Clean engineering across Python AI backends, relational Java desktop apps, and analytical data workflows.",
    skills: [
      "Python 3.11+",
      "TypeScript / JavaScript",
      "Java (Swing / JavaFX / JDBC)",
      "SQL / MySQL",
      "Pandas & NumPy",
      "Matplotlib & Seaborn",
    ],
  },
];
