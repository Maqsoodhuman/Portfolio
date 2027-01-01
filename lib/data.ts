export type Project = {
  name: string;
  year: string;
  /** cover photo (public path); cards without one get a designed cover */
  img?: string;
  /** object-position tailwind class for the cover crop */
  imgPos?: string;
  link: string;
  /** prize badge shown on the cover, linking to its source */
  award?: { label: string; link: string };
  desc: string;
  tags: string;
};

export type Job = {
  when: string;
  org: string;
  role: string;
  blurb: string;
};

export type Post = {
  title: string;
  meta: string;
  /** minutes to read */
  read: string;
  /** article link; falls back to the Medium profile until published */
  url?: string;
};

/** Canonical origin. The apex domain redirects to www. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.maqsoodhuman.com";

/** Medium profile: update the handle if it differs. */
export const MEDIUM_URL = "https://medium.com/@maqsoodhuman";

export const PROJECTS: Project[] = [
  {
    name: "Sus Coder",
    year: "2026",
    img: "/images/maqsood-suscoder-cap.jpg",
    imgPos: "object-[50%_35%]",
    link: "https://suscoder.work",
    award: { label: "Best AI/ML · UB Hacking 2026", link: "https://devpost.com/software/suscoder" },
    desc: "Shows how engineers work with Claude Code: who steers with their own judgement and who accepts whatever comes back. Secrets are redacted on the laptop, and every prompt is scored on six dimensions. Built in 24 hours by a team of four.",
    tags: "Claude Code hooks · FastAPI · TimescaleDB · React",
  },
  {
    name: "GPU Cluster Agent",
    year: "2026",
    img: "/images/maqsood-gpu-agent.jpg",
    link: "https://gpu-cluster-agent.fly.dev",
    desc: "Live demo: break a GPU in a simulated 64-GPU rack and watch two AI agents find the cause and move the training job. Safety rules check every action, and you approve before a node is taken out of service.",
    tags: "LangGraph · vLLM · LoRA · Triton",
  },
  {
    name: "Neural Observatory",
    year: "2026",
    img: "/images/maqsood-neural.png",
    imgPos: "object-[50%_42%]",
    link: "https://observatory.maqsoodhuman.com",
    desc: "Interactive, honest visualizations of a real GPT-2 forward pass: all 144 attention heads, the logit lens, and a guided 3D walkthrough from tokens to prediction. Every number is measured, not simulated.",
    tags: "GPT-2 · FastAPI · Next.js · Three.js",
  },
  {
    name: "Resist",
    year: "2026",
    img: "/images/maqsood-resist.png",
    link: "https://github.com/Maqsoodhuman/resist",
    desc: "Android app that curbs phone addiction: every unlock is gated behind a typed reason. Fully offline event log, deterministic usage stats, and an on-device model that clusters reasons and predicts overruns.",
    tags: "Kotlin · Jetpack Compose · Room",
  },
  {
    name: "MedRoute",
    year: "2026",
    img: "/images/maqsood-dl.jpg",
    imgPos: "object-[62%_30%]",
    link: "https://github.com/Maqsoodhuman/patient-portal-rag",
    desc: "Hybrid RAG + knowledge-graph clinical decision support. A trained MLP router picks the cheapest sufficient path per query: 96% accuracy at 42% less compute.",
    tags: "Gemma2-9B · FAISS · PrimeKG",
  },
  {
    name: "MolFM-Lite",
    year: "2025",
    link: "https://arxiv.org/abs/2602.22405",
    desc: "Published multimodal model fusing 1D, 2D and 3D molecular representations with cross-attention and FiLM conditioning.",
    tags: "arXiv · Deep learning · Chemistry",
  },
  {
    name: "Red Flag",
    year: "2025",
    img: "/images/maqsood-redflag-logo.png",
    link: "https://github.com/Maqsoodhuman/Red-Flag",
    desc: "Chrome extension that reads privacy policies for you: real-time LLM analysis with semantic chunking and dynamic page monitoring.",
    tags: "Manifest V3 · LLM inference",
  },
];

export const JOBS: Job[] = [
  {
    when: "2026 - NOW",
    org: "Kuiper Lab",
    role: "Agentic & Edge AI Engineer",
    blurb:
      "Multimodal models optimized for edge inference: 3× latency reduction on mobile hardware. Agentic workflows turning live camera feeds and voice into flight logic at 30+ FPS.",
  },
  {
    when: "2026 - NOW",
    org: "IAIMS",
    role: "Lead Technical Advisor",
    blurb:
      "Leading the team building a multi-agent AI governance pipeline: NIST AI RMF, ISO 42001 and the EU AI Act compiled into versioned, executable evidence with human-in-the-loop gates.",
  },
  {
    when: "2025 - NOW",
    org: "University at Buffalo",
    role: "AI Researcher · MS CS (4.0)",
    blurb:
      "Clinical sensing research (wound infection detection, ICU monitoring) and digital-twin autonomous-vehicle simulation with CARLA + ROS 2 at CAVAS Lab.",
  },
  {
    when: "2021 - 2025",
    org: "LTIMindtree · Portland General Electric",
    role: "Senior Cloud Engineer (ML)",
    blurb:
      "Replaced legacy systems with event-driven AWS: 30% cost cut, 99.9% uptime. 100+ APIs, Databricks pipelines 50% faster, GenAI assistant on Bedrock, CI/CD 60% quicker.",
  },
];

export const POSTS: Post[] = [
  {
    title: "Compliance as code: making the EU AI Act executable",
    meta: "GOVERNANCE",
    read: "8 min",
  },
  {
    title: "Getting 30 FPS multimodal inference out of edge hardware",
    meta: "EDGE AI",
    read: "6 min",
  },
  {
    title: "What a 2M-event day teaches you about pipeline design",
    meta: "CLOUD",
    read: "7 min",
  },
];

/** Visible on the page and in llms.txt. Every claim must match lib/bio.ts. */
export const FAQS = [
  {
    q: "Who is Mohammed Maqsood Ahmed?",
    a: "Mohammed Maqsood Ahmed is a Senior AI-Cloud Engineer based in Buffalo, NY, with 4+ years in production. The work covers edge inference on drones, LLM applications and cloud platforms.",
  },
  {
    q: "What is Maqsood working on now?",
    a: "Three roles: Agentic & Edge AI Engineer at Kuiper Lab, Lead Technical Advisor at IAIMS for a multi-agent AI governance pipeline, and AI researcher at the University at Buffalo.",
  },
  {
    q: "What does Maqsood specialize in?",
    a: "Multimodal models and LLMs, RAG, real-time edge inference, and event-driven AWS. Regular tools include PyTorch, LangChain, Databricks, Spark, Docker, Kubernetes, Terraform and ROS 2.",
  },
  {
    q: "Has Maqsood published research?",
    a: "Yes. Maqsood is a co-author of MolFM-Lite (arXiv 2602.22405), a multimodal model for molecular property prediction that combines 1D, 2D and 3D molecular representations.",
  },
  {
    q: "Is Maqsood available for hire?",
    a: "Yes, for full-time roles, freelance work and talks. Use the email or LinkedIn link in the contact section of this site.",
  },
];

export const LIME_MARQUEE = [
  "Multimodal models",
  "✦",
  "Agentic pipelines",
  "✦",
  "2M events / day",
  "✦",
  "99.9% uptime",
  "✦",
  "Edge inference",
  "✦",
  "Published research",
  "✦",
];

/** [iconKey | null, label]: icon only where the brand logo truly matches */
export const TECH_MARQUEE: Array<[string | null, string]> = [
  ["amazonwebservices", "AWS"],
  [null, "Bedrock"],
  ["python", "Python"],
  ["langchain", "LangChain"],
  ["apachespark", "Spark"],
  ["databricks", "Databricks"],
  ["ros", "ROS 2"],
  ["docker", "Docker"],
  ["kubernetes", "Kubernetes"],
  ["pytorch", "PyTorch"],
  [null, "FAISS"],
  [null, "CARLA"],
  ["jenkins", "Jenkins"],
  ["tensorflow", "TensorFlow"],
  ["terraform", "Terraform"],
];

export const HERO_STACK = [
  "python",
  "amazonwebservices",
  "kubernetes",
  "docker",
  "pytorch",
  "langchain",
];
