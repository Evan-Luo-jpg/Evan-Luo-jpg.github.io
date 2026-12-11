/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file, save, and the site updates. No database needed.
 *
 *  Images go in /public and are referenced as "/filename.png".
 *
 *  Email is stored in two pieces on purpose so the full address
 *  never appears as plain text in the built HTML (anti-spam).
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Evan Luo",
  tagline: "CS + Applied Math @ Brown University",
  about:
    "I'm a CS + Applied Math student at Brown. I do research on physics-aware video generation, and I build software along the way.",
  location: "Providence, RI",
  emailUser: "evan_luo",
  emailDomain: "brown.edu",
  github: "https://github.com/Evan-Luo-jpg",
  linkedin: "https://www.linkedin.com/in/evan-luo-48a755261/",
  /** Shown in the footer "view source" badge. */
  sourceRepo: "https://github.com/Evan-Luo-jpg/Evan-Luo-jpg.github.io",
};

export const education = {
  school: "Brown University",
  degree: "B.S. Computer Science & Applied Math",
  grad: "May 2028",
  gpa: "4.0",
  coursework: [
    "Computer Vision",
    "Graduate-level Deep Learning",
    "Machine Learning",
    "Data Structures & Algorithms",
    "Computer Systems Fundamentals",
    "Computational Statistics",
  ],
  activities: ["Co-President, Quant Trading at Brown", "Poker Club"],
};

/** Sidebar "LATEST NEWS" box. Newest first. */
export const news: string[] = [
  "Joining SIG as a Quantitative Strategy Developer Intern (Summer 2027)",
  "Goal Force accepted to CVPR 2026",
  "Force Prompting accepted to NeurIPS 2025",
];

export const awards: string[] = [
  "Undergraduate Research Award (Fall 2025)",
  "National Merit Finalist",
  "US Presidential Scholars Nominee",
];

export const teaching: { course: string; term: string }[] = [
  { course: "Machine Learning", term: "Spring 2027" },
  { course: "Computer Vision", term: "Fall 2026" },
  { course: "Computational Probability & Statistics", term: "Fall 2026" },
];

export interface Job {
  org: string;
  role: string;
  location: string;
  dates: string;
  details?: string[];
}

export const experience: Job[] = [
  {
    org: "Susquehanna International Group",
    role: "Incoming Quantitative Strategy Developer Intern",
    location: "Bala Cynwyd, PA",
    dates: "Summer 2027",
  },
  {
    org: "IBM",
    role: "Software Engineering Intern",
    location: "Austin, TX",
    dates: "Summer 2026",
    details: [
      "Developed a centralized React QA Release Dashboard for watsonx Orchestrate to accelerate blocker detection",
      "Integrated asynchronous API data fetching to simultaneously monitor parallel current and next releases",
    ],
  },
  {
    org: "Brown CS",
    role: "Research Assistant",
    location: "Providence, RI",
    dates: "2025 - present",
    details: [
      "Trained a model on fewer than 40K samples total, outperforming similar models",
      "Wrote Python and SLURM scripts generating 30K+ synthetic training videos in Unreal Engine and Blender, enabling a +45% improvement in physical realism",
    ],
  },
  {
    org: "Beaumont",
    role: "Software Engineering Intern",
    location: "Salt Lake City, UT",
    dates: "Summer 2025",
    details: [
      "Automated redaction of electronic case reports with PL/SQL on Oracle, cutting manual review time by ~75%",
      "Built a Python pipeline generating synthetic FHIR health data via BeautifulSoup and the OpenAI API",
    ],
  },
];

/** Shorter programs listed under experience. */
export const programs: Job[] = [
  {
    org: "Goldman Sachs",
    role: "Emerging Leaders Series: Engineering",
    location: "Dallas, TX",
    dates: "Jan - Apr 2026",
  },
  {
    org: "Susquehanna",
    role: "Discovery Program",
    location: "New York City, NY",
    dates: "Apr 2026",
  },
];

export interface Publication {
  /** Short name shown in bold. */
  short: string;
  title: string;
  authors: string[];
  venue: string;
  note?: string;
  links: { label: string; href: string }[];
}

/** Your name is bolded automatically in the author list. */
export const publications: Publication[] = [
  {
    short: "Goal Force",
    title: "Teaching Video Models To Accomplish Physics-Conditioned Goals",
    authors: [
      "Nate Gillman", "Yinghua Zhou", "Zitian Tang", "Evan Luo", "Arjan Chakravarthy",
      "Daksh Aggarwal", "Michael Freeman", "Chen Sun",
    ],
    venue: "CVPR 2026",
    note: "Selected for presentation at Computer Vision Day, NYU",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2601.05848" },
      { label: "project page", href: "https://goal-force.github.io/" },
    ],
  },
  {
    short: "Force Prompting",
    title: "Video Generation Models Can Learn and Generalize Physics-based Control Signals",
    authors: [
      "Nate Gillman", "Charles Herrmann", "Michael Freeman", "Daksh Aggarwal", "Evan Luo",
      "Deqing Sun", "Chen Sun",
    ],
    venue: "NeurIPS 2025",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2505.19386" },
      { label: "project page", href: "https://force-prompting.github.io/" },
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  repo?: string;
  /** Path in /public, e.g. "/chessengine.png". Leave out for a blank thumbnail. */
  image?: string;
}

export const projects: Project[] = [
  {
    title: "DiffReFace",
    description:
      "Fine-tuned a Stable Diffusion pipeline, training an IP-Adapter and ControlNet from scratch to disentangle identity from facial structure for face swapping on FFHQ.",
    tech: ["Python", "PyTorch", "HuggingFace", "ONNX", "CUDA"],
  },
  {
    title: "SVD Canny",
    description:
      "Fine-tuned Stable Video Diffusion with LoRA and adapted it to take an additional Canny edge channel as a control signal.",
    tech: ["Python", "PyTorch", "HuggingFace", "OpenCV"],
    repo: "https://github.com/Evan-Luo-jpg/SVD_CannyEdges",
    image: "/SVD_Canny.png",
  },
  {
    title: "AIWebRunners",
    description: "Hack@Brown 2025 project, inspired by Wikirace.",
    tech: ["TypeScript", "React", "Next.js", "Go", "Python"],
    repo: "https://github.com/KevenLi8888/hackatbrown25",
    image: "/WikiRacer.png",
  },
  {
    title: "ChessEngine",
    description: "High-performance chess engine using Minimax and quiescence search.",
    tech: ["C++17"],
    repo: "https://github.com/Evan-Luo-jpg/Chess",
    image: "/chessengine.png",
  },
  {
    title: "Poker Parlor",
    description: "Terminal-based poker game with a hand evaluator using bitwise operations and lookup tables.",
    tech: ["C++23"],
    repo: "https://github.com/Evan-Luo-jpg/PokerParlor",
    image: "/pokergame.png",
  },
  {
    title: "PVDXos",
    description: "Firmware for satellite components with Brown Space Engineering's flight software team.",
    tech: ["C"],
    repo: "https://github.com/BrownSpaceEngineering/PVDXosV2",
    image: "/pvdxos.png",
  },
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "HTML/CSS", "SQL", "PL/SQL"] },
  { category: "Frameworks", items: ["React", "Next.js", "Tailwind CSS", "FastAPI"] },
  {
    category: "ML / Data",
    items: ["PyTorch", "TensorFlow", "HuggingFace", "OpenCV", "scikit-learn", "NumPy", "pandas", "SciPy", "Matplotlib"],
  },
  { category: "Tools", items: ["Git", "Oracle", "Firebase", "MongoDB", "CMake", "OpenAI API", "BeautifulSoup"] },
];
