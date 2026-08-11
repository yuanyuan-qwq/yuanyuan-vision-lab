export const links = {
  github: "https://github.com/yuanyuan-qwq",
  linkedin: "https://www.linkedin.com/in/lum-fu-yuan-328578170",
  email: "mailto:yuanyuanitsolution@gmail.com?subject=AI%20project%20inquiry",
  phone: "tel:+601175152070",
  whatsapp: "https://wa.me/601175152070",
  ransomware: "https://github.com/AI-Computer-Vision/ransomware_detection",
  collaborator: "https://github.com/Gozilasim",
} as const;

export const navItems = [
  { label: "Work", href: "#work", target: "work" },
  { label: "About", href: "#about", target: "about" },
  { label: "Skills", href: "#skills", target: "skills" },
  { label: "Experience", href: "#experience", target: "experience" },
  { label: "Contact", href: "#contact", target: "contact" },
] as const;

export type Project = {
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: readonly string[];
  repository?: string;
  demo?: string;
  visual:
    | "smartstock"
    | "tomatrac"
    | "visionclear"
    | "engine"
    | "flutter"
    | "fuzzy"
    | "dijkstra"
    | "genetic";
};

export const projects: readonly Project[] = [
  {
    index: "02",
    title: "SMARTSTOCK",
    category: "Warehouse computer vision",
    description:
      "Professional computer-vision work for warehouse stock visibility, combining object detection with practical operational workflows.",
    technologies: ["YOLOv8", "Python", "Computer Vision", "Automation"],
    visual: "smartstock",
  },
  {
    index: "03",
    title: "TomaTrac",
    category: "Precision agriculture",
    description:
      "An AI-enabled mobile concept for tomato disease recognition, growth-stage classification, and plant-care guidance.",
    technologies: ["CNN", "YOLO", "NLP", "Fuzzy Logic"],
    repository: "https://github.com/yuanyuan-qwq/TomaTrac",
    demo: "https://youtu.be/_SMn4LhpHGw?si=aVBkrJA6D6APJMWW",
    visual: "tomatrac",
  },
  {
    index: "04",
    title: "VisionClear",
    category: "Computational image enhancement",
    description:
      "A MATLAB dehazing pipeline that improves clarity, contrast, and legibility in outdoor scenes affected by fog and haze.",
    technologies: ["MATLAB", "Multi-Scale Retinex", "CLAHE", "Image Processing"],
    repository:
      "https://github.com/yuanyuan-qwq/VisionClear-Advanced-Techniques-for-Dehazing-and-Enhancing-Images",
    visual: "visionclear",
  },
  {
    index: "05",
    title: "Engine Health Prediction",
    category: "Predictive maintenance",
    description:
      "A feedforward neural-network study for identifying engine conditions from operational sensor readings.",
    technologies: ["R", "Keras", "Neural Networks", "Data Analysis"],
    repository:
      "https://github.com/yuanyuan-qwq/ANN-AUTOMOTIVE-VEHICLES-ENGINE-HEALTH-PREDICTION",
    visual: "engine",
  },
  {
    index: "06",
    title: "Time Management Flutter Application",
    category: "Mobile product development",
    description:
      "A Flutter productivity application exploring structured planning, prioritisation, and focused day-to-day task management.",
    technologies: ["Flutter", "Dart", "Mobile UI", "Product Design"],
    repository: "https://github.com/yuanyuan-qwq/time_management_mobile_app_prod",
    visual: "flutter",
  },
  {
    index: "07",
    title: "Fuzzy C-Means",
    category: "Unsupervised clustering",
    description:
      "A country-data clustering study using Fuzzy C-Means to identify countries most in need of assistance.",
    technologies: ["Python", "Jupyter", "Fuzzy C-Means", "Clustering"],
    repository: "https://github.com/yuanyuan-qwq/Fuzzy-C-Means",
    visual: "fuzzy",
  },
  {
    index: "08",
    title: "Dijkstra’s Algorithm",
    category: "Graph algorithms",
    description:
      "A Python shortest-path implementation using Dijkstra’s algorithm and a heap with O(E log V) complexity.",
    technologies: ["Python", "Dijkstra", "Heap", "Graph Algorithms"],
    repository: "https://github.com/yuanyuan-qwq/Dijkstra-s-algorithm",
    visual: "dijkstra",
  },
  {
    index: "09",
    title: "Genetic Algorithms",
    category: "Evolutionary optimization",
    description:
      "An evolutionary-computing project for optimizing CCTV placement in an office lobby through population, fitness, selection, crossover, and mutation strategies.",
    technologies: ["Genetic Algorithms", "Optimization", "Fitness Functions", "Evolutionary Computing"],
    repository: "https://github.com/yuanyuan-qwq/Genetic-Algorithms-",
    visual: "genetic",
  },
];

export const experience = [
  {
    period: "2025 — present",
    company: "iFAST",
    role: "Full-stack Developer Intern → IT Specialist",
    summary: [
      "Provided live production support, Singapore server monitoring, and cross-team issue resolution.",
      "Enhanced Settlement, Cash Service, Bank, and Insurance systems, including accelerating withdrawal processing from T+1 to near-instant completion within seconds.",
      "Worked with infrastructure teams to manage Kubernetes clusters and delivery tooling across DevOps, Nginx/LB, H5, microservices, API gateway, queue-based chain processing, Jenkins, and Argo CD.",
      "Managed end-to-end delivery from requirements, ERD, UI/UX, and quotations through development, testing, and deployment.",
      "Built an AI + KBS Settlement knowledge base with Obsidian to help new joiners understand system logic faster, reduce repeated work and AI token usage.",
    ],
    tags: ["Live support", "Settlement systems", "Kubernetes", "End-to-end delivery", "AI knowledge base"],
  },
  {
    period: "2024 — 2025",
    company: "Panda Eco",
    role: "AI Solution Provider · Contract",
    summary:
      "Applied computer vision to practical business scenarios including warehouse stock detection, customer tracking, and car-park traffic analysis.",
    tags: ["YOLOv8", "CNN", "Computer vision"],
  },
] as const;

export const supportingExperience = [
  "Programming and computing educator",
  "Design and digital-content work",
  "Freelance software and AI projects",
] as const;

export const skillGroups = [
  {
    title: "AI / ML",
    skills: ["Computer Vision", "YOLO", "CNN", "TensorFlow", "Keras", "Scikit-learn", "Fuzzy Logic", "NLP"],
  },
  {
    title: "Backend / Data",
    skills: ["Python", "FastAPI", "Java", "SQL", "SQLite", "REST APIs", "Power BI", "Data Analysis"],
  },
  {
    title: "Enterprise Development",
    skills: ["Full-stack delivery", "Production support", "System enhancement", "Service integration", "Technical documentation"],
  },
  {
    title: "Mobile / Product",
    skills: ["Flutter", "Dart", "React", "TypeScript", "Vite", "Tailwind CSS", "UI prototyping"],
  },
  {
    title: "Delivery / Infrastructure",
    skills: ["Git", "Docker", "CI/CD", "Kubernetes", "Jenkins", "Argo CD", "Nginx"],
  },
] as const;
