export const openSource = {
  name: "ClickHouse",
  pr: 127655,
  href: "https://github.com/ClickHouse/ClickHouse/pull/127655",
  status: "merged",
  title: "Fixing UTM and MGRS conversions near the equator",
  summary: "A rounding error could move a point just south of the equator to nearly 90° north when converting to UTM and back.",
  detail: "I corrected the latitude band calculation and MGRS grid encoding, then added regression tests for coordinates on both sides of the equator.",
  stack: ["C++", "SQL", "Geospatial", "Regression testing"],
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  stack: string[];
  bullets: string[];
  href: string;
  demo?: string;
  status: "deployed" | "shipped" | "tutorial";
  result?: string;
  archived?: boolean;
};

export const projects: Project[] = [
  {
    id: "rehabmirror",
    result: "100% on-device tracking · 147 tests",
    name: "RehabMirror",
    tagline: "Real-time squat tracking with a webcam",
    stack: ["Next.js", "React", "TypeScript", "MediaPipe", "Web Workers", "Supabase", "PostgreSQL"],
    bullets: [
      "Counted squats in real time by tracking knee angle and hip movement with MediaPipe in a Web Worker.",
      "Kept video and pose data in the browser while flagging reps that differed from the set’s usual depth or pace.",
      "Built private workout histories and let participants share individual assigned sets with a reviewer.",
    ],
    href: "https://github.com/Vevan05/RehabMirror",
    demo: "https://rehab-mirror.vercel.app/",
    status: "deployed",
  },
  {
    id: "vync",
    result: "10,000 edits · Zero divergence",
    name: "Vync",
    tagline: "Real-time collaborative code editor",
    stack: ["React", "Node.js", "Socket.IO", "Yjs", "PostgreSQL", "Redis", "Docker"],
    bullets: [
      "Google Docs–style collaborative code editor using CRDTs (Yjs) for low-latency, conflict-free concurrent editing.",
      "Verified that all 20 clients reached the same document state in a concurrent editing stress test.",
      "Sandboxed 5 languages in Docker (128 MB memory, 0.5 CPU, network disabled), with containment tested against fork and memory bombs.",
      "Measured p50 execution latency of 0.5–0.9 s (interpreted) and 1.4–4.9 s (compiled).",
    ],
    href: "https://github.com/Vevan05/Vync",
    status: "shipped",
  },
  {
    id: "10kwery",
    result: "93% Hit@5 · 100% valid citations",
    name: "10Kwery",
    tagline: "SEC filing RAG system",
    stack: ["Python", "ChromaDB", "Sentence Transformers", "BM25", "Groq", "FastAPI", "Gradio", "tiktoken", "Beautiful Soup"],
    bullets: [
      "End-to-end RAG system over SEC 10-K/10-Q filings with citation-grounded answers and refusal for out-of-corpus queries.",
      "Four-channel hybrid retrieval (dense, BM25, table-specific) fused with RRF and cross-encoder reranking.",
      "Split filings by section and table, reaching 0.933 MRR on a 60-question evaluation set.",
    ],
    href: "https://github.com/vevan05/10Kwery",
    status: "shipped",
  },
  {
    id: "hybrid-search-engine",
    result: "1.00 Recall@10 on 16,770 chunks",
    name: "Cairn",
    tagline: "Hybrid search engine with A/B testing",
    stack: ["Python", "NumPy", "FastAPI", "React", "TypeScript", "ONNX"],
    bullets: [
      "Built HNSW, BM25, rank fusion and int8 quantization from scratch without a vector database.",
      "Fixed an int8 quantization bug that used only 3 of 256 levels, improving cosine similarity from 0.71 to 0.9999.",
      "Measured a 4.3% false-positive rate in A/A tests of the experimentation platform.",
      "Streamed results from FastAPI to a React dashboard and added 36 pytest tests.",
    ],
    href: "https://github.com/Vevan05/Cairn",
    demo: "https://cairn-ivory.vercel.app/",
    status: "deployed",
  },
  {
    id: "harvest-hub",
    archived: true,
    name: "Harvest Hub — Smart Crop Yield Prediction Platform",
    tagline: "Full-stack crop yield prediction platform",
    stack: ["Python", "Flask", "Scikit-learn", "React", "Vite", "JavaScript", "WeatherAPI", "Google Gemini API"],
    bullets: [
      "Full-stack crop yield platform with an ML model that predicts yields from crop, season, soil, and nutrient inputs.",
      "Geolocation and WeatherAPI supply location-specific temperature and rainfall for context-aware predictions.",
      "Google Gemini API generates localized, multilingual farming advice from crop and soil conditions.",
      "React dashboard on a Flask REST API connects inputs, model inference, weather, and AI recommendations.",
    ],
    href: "https://github.com/Vevan05/harvest-hub",
    status: "shipped",
  },
  {
    id: "leaf-disease",
    result: "98.75% accuracy across 38 classes",
    archived: true,
    name: "Plant Leaf Disease Detection",
    tagline: "Transfer-learning classifier, 38 disease classes",
    stack: ["Python", "TensorFlow", "Keras", "ResNet50", "Streamlit", "Scikit-learn"],
    bullets: [
      "Fine-tuned ResNet50 on 50,000+ plant leaf images to classify plant diseases.",
      "Deployed a Streamlit app for real-time image upload with disease predictions and confidence scores.",
    ],
    href: "https://github.com/Vevan05/Plant-Leaf-Disease-Detection",
    status: "shipped",
  },
  {
    id: "emotion-detector",
    result: "30,000+ training images",
    archived: true,
    name: "Real-Time Emotion Detector",
    tagline: "Live facial emotion recognition",
    stack: ["Python", "TensorFlow/Keras", "OpenCV", "CNN", "NumPy"],
    bullets: [
      "Real-time facial emotion recognition with OpenCV and a CNN trained on FER-2013.",
      "Classifies seven emotions from live webcam input, with preprocessing and augmentation for varied lighting and pose.",
    ],
    href: "https://github.com/Vevan05/Real-Time-Emotion-Detector",
    status: "shipped",
  },
  {
    id: "machine-learning-repo",
    result: "40+ ML topics",
    archived: true,
    name: "Machine Learning Repository",
    tagline: "Hands-on ML learning repository from Udemy course",
    stack: ["Python", "NumPy", "Pandas", "Scikit-learn", "TensorFlow", "NLTK", "Matplotlib"],
    bullets: [
      "Implemented algorithms from regression to deep learning for the Udemy 'Machine Learning A-Z' course.",
      "Per-topic Python scripts and Jupyter notebooks with datasets, spanning clustering, association rules, RL, NLP, and RNNs.",
      "Includes dimensionality reduction (PCA, LDA, Kernel PCA) and gradient boosting (XGBoost, CatBoost, LightGBM).",
      "Each topic folder contains .ipynb notebooks and a data.csv for hands-on practice.",
    ],
    href: "https://github.com/Vevan05/Machine-Learning",
    status: "tutorial",
  },
];

const resumeFilename = "Vevan_O_Narain_Resume.pdf";
const cgpa = "9.45";
export const leetcodeSolved = "250+";

export const profile = {
  name: "Vevan O Narain",
  initials: "VN",
  role: "CSE (AI/ML) — VIT Vellore",
  tagline: "I build systems that hold together in real\u00a0time and at scale.",
  summary:
    "I’m Vevan O Narain, a third-year computer science student at VIT Vellore. I build backend services and real-time web apps in Python and TypeScript, use C++ for systems programming, and apply machine learning to search and computer vision.",
  email: "vevanonarain@gmail.com",
  phone: "+91-9811311028",
  links: {
    github: "https://github.com/Vevan05",
    linkedin: "https://www.linkedin.com/in/vevan-o-narain/",
    leetcode: "https://leetcode.com/u/Vevan05/",
  },
  resumeFilename,
  resume: `/${resumeFilename}`,
  stats: [
    { value: cgpa, label: "CGPA" },
    { value: leetcodeSolved, label: "LeetCode solved" },
    {
      value: String(projects.filter((p) => p.status === "shipped" || p.status === "deployed").length),
      label: "systems shipped",
    },
    { value: String(projects.filter((p) => p.demo).length), label: "live demos" },
  ],
};

export const skillStrata = [
  {
    layer: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "SQL", "Java"],
  },
  {
    layer: "Foundations",
    items: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "OOP", "CRDTs"],
  },
  {
    layer: "Machine learning & vision",
    items: ["MediaPipe", "OpenCV", "PyTorch", "TensorFlow", "Keras", "scikit-learn", "NumPy", "pandas", "ONNX"],
  },
  {
    layer: "Search & retrieval",
    items: ["RAG", "Sentence Transformers", "HNSW", "BM25", "RRF", "ChromaDB", "Groq"],
  },
  {
    layer: "Frontend & real-time",
    items: ["React", "Next.js", "Web Workers", "Socket.IO", "Yjs", "Tailwind CSS", "Astro", "Three.js"],
  },
  {
    layer: "Backend & APIs",
    items: ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs", "Server-Sent Events"],
  },
  {
    layer: "Databases & deployment",
    items: ["PostgreSQL", "Supabase", "Redis", "MongoDB", "Docker", "Vercel", "Linux"],
  },
  {
    layer: "Tooling & testing",
    items: ["Git", "GitHub", "GitHub Actions", "Playwright", "Vitest", "pytest", "Jupyter Notebook", "VS Code"],
  },
];

export const education = [
  {
    period: "2024 — 2028",
    title: "B.Tech, Computer Science & Engineering (AI & ML)",
    place: "Vellore Institute of Technology, Vellore",
    detail: `Cumulative GPA: ${cgpa} · Expected graduation: May 2028`,
  },
  {
    period: "2024",
    title: "Senior Secondary (Class XII), CBSE",
    place: "Modern School, Barakhamba Road",
    detail: "90.2% · PCM with Computer Science",
  },
  {
    period: "2022",
    title: "Secondary (Class X), CBSE",
    place: "Modern School, Barakhamba Road",
    detail: "96%",
  },
];

export const certifications = [
  {
    name: "Machine Learning A-Z",
    issuer: "SuperDataScience Team",
    href: "https://ude.my/UC-d7a1b5fd-0619-40cc-a556-7da220ab4298",
  },
  {
    name: "The MERN Fullstack Guide",
    issuer: "Maximilian Schwarzmüller & Manuel Lorenz",
    href: "https://ude.my/UC-b522dcb0-50d8-40c2-bb6e-42658f63ff98",
  },
  {
    name: "Oracle Cloud Infrastructure Generative AI Professional",
    issuer: "Oracle",
    href: "https://drive.google.com/file/d/1jb9tpDP7qSTyEOn-E3LWpmmfJYatAJ4R/view?usp=sharing",
    scoreReport: "https://drive.google.com/file/d/16R0Cjk6ztWGTGmfZ5FlmuzZ5MgbYGWcp/view?usp=sharing",
  },
];
