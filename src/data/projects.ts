export type ProjectCategory = "nlp-agents" | "computer-vision" | "ml-recommender";

export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  description: string;
  longDescription: string;
  metrics?: ProjectMetric[];
  tech: string[];
  features: string[];
  github?: string;
  liveDemo?: string;
  videoSrc?: string;
  imageSrc?: string;
  visualType?: "video" | "image" | "el-klam" | "cloudbot";
  featured: boolean;
  accentColor?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "el-klam-3la-eh",
    title: "El-Klam-3la-Eh · الكلام على إيه",
    subtitle: "Multitask Cross-Lingual NLP + Groq RAG",
    category: "nlp-agents",
    year: "2026",
    description:
      "Arabic, English & Franco-Arabizi code-switching analyzer uniting a from-scratch PyTorch Transformer, AraBERTv02-Large multitask + dialect head, FastAPI, and Next.js 15 RAG Studio.",
    longDescription:
      "ANU NLP Flagship: engineered a leakage-free cross-lingual code-switching pipeline with a 9,602-entry Arabizi normalizer, a 3.59M pure-PyTorch Transformer, and led M4 — a Shared AraBERTv02-Large Multitask model + 5-Class DialectHead that cuts trainable parameters by 49.7% (204.3M vs 406.2M) while preserving 99.89% LID and 70.24% sentiment accuracy, backed by 71 passing pytest tests and a Next.js + Groq BM25/RAG workbench.",
    metrics: [
      { label: "Param Reduction", value: "-49.7%" },
      { label: "LID Test Acc", value: "99.89%" },
      { label: "Sent Test Acc", value: "70.24%" },
      { label: "Pytest Suite", value: "71 Passed" },
    ],
    tech: ["PyTorch", "AraBERTv02-Large", "FastAPI", "Next.js 15", "TypeScript", "Groq RAG", "Pytest"],
    features: [
      "M4 Shared Multitask + 5-Class DialectHead (-49.7% params)",
      "9,602-entry Franco-Arabizi lexicon + WordCharCNN ablation (0.9918 F1)",
      "Zero-overlap stratified split contract & 71 passing pytest tests",
      "Next.js 15 live code-switching studio & Groq + BM25 grounded assistant",
    ],
    github: "https://github.com/BassemRamdan/El-Klam-3la-Eh",
    visualType: "el-klam",
    featured: true,
    accentColor: "#38BDF8",
  },
  {
    id: "retail-vision",
    title: "Retail Vision — Smart Shelf Detection",
    subtitle: "Dense Computer Vision + MLOps Platform",
    category: "computer-vision",
    year: "2026",
    description:
      "End-to-end SKU-110K shelf detection & zone inventory platform powered by YOLO11s @ 960px, EXIF-safe preprocessing, MLflow tracking, drift monitoring, and Dockerized FastAPI.",
    longDescription:
      "Full 28-shard Computer Vision & MLOps system trained on 11,738 integrity-checked SKU-110K images (256-bit dHash near-duplicate removal across train/val). One-shot locked evaluation on 2,935 held-out test images (431,419 boxes) achieves 0.8726 mAP@0.5 (0.8841 F1@0.5) and 13.42 counting MAE with horizontal Left/Center/Right zone analytics, >=20% shelf-gap alerts, FastAPI, MLflow, Docker, and 9 automated pytest suites.",
    metrics: [
      { label: "Test mAP@0.5", value: "0.8726" },
      { label: "Test F1@0.5", value: "0.8841" },
      { label: "Counting MAE", value: "13.42" },
      { label: "Test Set", value: "2,935 imgs" },
    ],
    tech: ["PyTorch", "YOLO11s", "Faster R-CNN", "FastAPI", "MLflow", "Docker", "Pytest"],
    features: [
      "Unified EXIF transpose + 1280px letterbox pipeline across train & serving",
      "Held-out test lock (2,935 imgs) with dHash zero-leakage verification",
      "Per-zone stock counting, >=20% empty shelf gap alerts & drift logs",
      "9 pytest suites + Docker Compose deployment & review queue",
    ],
    github: "https://github.com/BassemRamdan/Smart_Retail_Inventory_Detection",
    imageSrc: "/projects/retail-vision-demo.png",
    visualType: "image",
    featured: true,
    accentColor: "#D4AF37",
  },
  {
    id: "cloudbot",
    title: "CloudBot — Security-First EC2 Agent",
    subtitle: "Agentic AI · Tool Guardrails · AWS RAG",
    category: "nlp-agents",
    year: "2026",
    description:
      "Conversational AWS EC2 infrastructure agent pairing Groq tool calling, deterministic Python policy validation, SHA-hashed human confirmation, Boto3, and ChromaDB RAG citations.",
    longDescription:
      "Built an agentic cloud assistant where no LLM response can execute AWS writes directly. Every EC2 action passes through Python-enforced allowlists (t2/t3 micro/small, max 1 instance, mandatory governance tags), SHA parameter-hashed human-in-the-loop confirmation, live AMI/instance checks via Boto3, and cited AWS answers via local all-MiniLM-L6-v2 embeddings + ChromaDB.",
    metrics: [
      { label: "RAG Store", value: "ChromaDB" },
      { label: "Embeddings", value: "MiniLM-L6" },
      { label: "Safety Gate", value: "SHA-Hash" },
      { label: "Pytest Suite", value: "4 Suites" },
    ],
    tech: ["Python", "Groq API", "Boto3", "ChromaDB", "Sentence-Transformers", "Streamlit", "Pytest"],
    features: [
      "Deterministic PolicyValidator: micro/small allowlist & tag enforcement",
      "Parameter-hashed PendingAction confirmation before EC2 provisioning/termination",
      "Local MiniLM + ChromaDB RAG pipeline returning cited AWS documentation",
      "JSONL activity audit logs & automated pytest guardrails suite",
    ],
    github: "https://github.com/BassemRamdan/CloudBot",
    visualType: "cloudbot",
    featured: true,
    accentColor: "#34D399",
  },
  {
    id: "movie-recommendation",
    title: "CineMatch — Hybrid Movie Recommender",
    subtitle: "TF-IDF + Biased SVD Matrix Factorization",
    category: "ml-recommender",
    year: "2026",
    description:
      "Zero-leakage MovieLens 100K hybrid recommender blending TF-IDF genre cosine similarity with NumPy/Surprise Biased SVD collaborative filtering in an interactive Streamlit UI.",
    longDescription:
      "Engineered an 80/20 chronological split recommender pipeline strictly isolating training normalization statistics from held-out test ratings. Features TF-IDF + disambiguated title matching paired with both Surprise SVD and a vectorized NumPy Biased SVD backend (4.49s fit on MovieLens 100K, 0.8669 RMSE, 0.7121 Precision@10).",
    metrics: [
      { label: "Test RMSE", value: "0.8669" },
      { label: "Precision@10", value: "71.2%" },
      { label: "Fit Time", value: "4.49s" },
      { label: "Dataset", value: "100K Ratings" },
    ],
    tech: ["Python", "Scikit-learn", "NumPy SVD", "Pandas", "Streamlit", "Pytest"],
    features: [
      "Leakage-free chronological train/test split before user normalization",
      "Vectorized NumPy Biased SVD fallback compatible with NumPy 2.x",
      "Disambiguated Seed Title + Literal search across 9,742 movies",
      "Automated unit tests verifying ranking & zero split leakage",
    ],
    github: "https://github.com/BassemRamdan/CineMatch",
    liveDemo: "https://cine-matchs.streamlit.app/",
    videoSrc: "https://res.cloudinary.com/buqstraz/video/upload/v1784044769/movie-recommender_kht8ld.mp4",
    visualType: "video",
    featured: true,
    accentColor: "#A78BFA",
  },
  {
    id: "ai-student-impact",
    title: "AI Student Impact Analytics",
    subtitle: "NTI Capstone · Tabular ML + Cloud",
    category: "ml-recommender",
    year: "2025",
    description:
      "Data science & XGBoost analytics platform evaluating Generative AI's impact on GPA, skill retention, and burnout across 50K student records.",
    longDescription:
      "Developed as the NTI–ITIDA 120-hour Machine Learning Capstone. Combines multi-stage statistical EDA, feature engineering, XGBoost / ensemble predictive modeling, and interactive Plotly dashboards deployed on Streamlit Cloud.",
    metrics: [
      { label: "Program", value: "NTI 96%" },
      { label: "Scale", value: "50K Rows" },
    ],
    tech: ["Python", "XGBoost", "Scikit-learn", "Pandas", "Plotly", "Streamlit"],
    features: [
      "Interactive multi-dimensional student impact explorer",
      "XGBoost & Scikit-learn predictive modeling pipeline",
      "Live cloud deployment on Streamlit",
    ],
    github: "https://github.com/BassemRamdan/AI-Student-Impact",
    liveDemo: "https://ai-student-impacts.streamlit.app/",
    videoSrc: "https://res.cloudinary.com/buqstraz/video/upload/v1784044769/ai-student-impact_gow2sl.mp4",
    visualType: "video",
    featured: false,
    accentColor: "#D4AF37",
  },
  {
    id: "cnn-ffnn",
    title: "Intel Scene CNN vs FFNN Benchmark",
    subtitle: "PyTorch Vision · Feature Map Explorer",
    category: "computer-vision",
    year: "2026",
    description:
      "Controlled PyTorch benchmark comparing SimpleCNN (85.77% held-out test accuracy) vs SimpleFFNN across 24,335 scene images with Conv1 activation visualization.",
    longDescription:
      "Built custom PyTorch CNN and FFNN training loops on Intel Scene Classification with deterministic validation transforms, best-checkpoint restoration inside EarlyStopping, safe weights_only=True inference, and a 5-page Streamlit dashboard visualizing 32 Conv1 filter activations.",
    metrics: [
      { label: "CNN Test Acc", value: "85.77%" },
      { label: "vs FFNN Gain", value: "+27.8 pts" },
    ],
    tech: ["PyTorch", "Torchvision", "NumPy", "Matplotlib", "Streamlit", "Pytest"],
    features: [
      "CNN (85.77% seg_test acc) vs FFNN (58.00%) empirical comparison",
      "Conv1 32-filter activation visualizer & safe checkpoint loading",
      "Clean val/test subset isolation & automated model smoke tests",
    ],
    github: "https://github.com/BassemRamdan/Intel-Scene-Classification-AI",
    videoSrc: "https://res.cloudinary.com/buqstraz/video/upload/v1784044761/deep-learning_c6j6y5.mp4",
    visualType: "video",
    featured: false,
    accentColor: "#4A7FA5",
  },
  {
    id: "scholara",
    title: "Scholara (EduGuide)",
    subtitle: "Bilingual Egyptian Arabic/EN Academic Advisor",
    category: "nlp-agents",
    year: "2026",
    description:
      "Offline multilingual MiniLM semantic intent router for Egyptian Arabic, Arabizi, and English paired with XGBoost & Random Forest student performance predictors.",
    longDescription:
      "Bilingual academic intelligence assistant handling colloquial Egyptian Arabic, Arabizi, and English queries offline via Sentence-Transformers semantic routing paired with XGBoost & Random Forest GPA/risk predictors across 5,000 student profiles.",
    metrics: [
      { label: "Languages", value: "AR / EN / Franco" },
      { label: "Models", value: "MiniLM + XGBoost" },
    ],
    tech: ["Python", "Sentence-Transformers", "XGBoost", "Random Forest", "Streamlit"],
    features: [
      "Multilingual semantic intent routing without external LLM cost",
      "XGBoost & Random Forest academic performance predictors",
    ],
    github: "https://github.com/BassemRamdan/Scholara",
    featured: false,
    accentColor: "#EC4899",
  },
  {
    id: "heart-disease",
    title: "Heart Disease Clinical Hybrid System",
    subtitle: "Experta Symbolic Rules + Decision Tree",
    category: "ml-recommender",
    year: "2026",
    description:
      "Hybrid clinical decision-support app pairing a 12-rule Experta forward-chaining engine with a tuned Decision Tree classifier in Streamlit.",
    longDescription:
      "Combined a 12-rule Experta clinical expert system with a Scikit-learn Decision Tree classifier for interpretable cardiovascular risk assessment.",
    metrics: [
      { label: "Rules", value: "12 Experta Rules" },
      { label: "Hybrid", value: "Symbolic + ML" },
    ],
    tech: ["Python", "Experta", "Scikit-learn", "Decision Tree", "Streamlit"],
    features: [
      "12-rule forward-chaining diagnostic explanations",
      "Tuned Decision Tree classifier & clinical Streamlit UI",
    ],
    github: "https://github.com/BassemRamdan/Heart-Disease-Detection-System",
    videoSrc: "https://res.cloudinary.com/buqstraz/video/upload/v1784044765/healthcare_lu2yjh.mp4",
    visualType: "video",
    featured: false,
    accentColor: "#C0504D",
  },
];
