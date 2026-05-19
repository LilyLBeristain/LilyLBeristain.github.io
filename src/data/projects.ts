export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  tech: string[];
  status: "completed" | "in-development";
  award?: string;
  links: {
    github?: string;
    demo?: string;
  };
  flagship?: boolean;
};

export const projects: Project[] = [
  {
    id: "scene-text-replacement",
    title: "Cross-Language Scene Text Replacement in Video",
    subtitle: "Computer Vision Pipeline · SFU Visual Computing",
    description:
      "A modular end-to-end pipeline that detects, tracks, translates, and replaces text in video frames across languages — preserving visual context while swapping the underlying content.",
    bullets: [
      "Designed a modular Python backend pipeline covering detection, tracking, translation, and inpainting stages, orchestrated via REST APIs",
      "Containerized each service with Docker and deployed GPU workloads on GCP virtual machines",
      "Built a JavaScript frontend for video uploads and real-time result visualization",
      "Achieved 1st place at the MPCS Project Innovation Competition 2025",
    ],
    tech: ["Python", "FastAPI", "OpenCV", "Docker", "GCP", "REST APIs", "JavaScript"],
    status: "completed",
    award: "1st Place — MPCS Project Innovation Competition 2025",
    links: {
      github: "https://github.com/LilyLBeristain",
    },
    flagship: true,
  },
  {
    id: "document-intelligence",
    title: "Document Intelligence API",
    subtitle: "NLP · Information Extraction · FastAPI",
    description:
      "A REST API that receives unstructured documents and returns structured data: extracted entities, document classification, and key field identification — powered by a pre-trained NLP model.",
    bullets: [
      "FastAPI backend with modular inference pipeline for entity extraction and document classification",
      "Hugging Face Transformers model for named entity recognition without training from scratch",
      "Clean JSON schema output designed for downstream consumption",
      "Dockerized for portable deployment",
    ],
    tech: ["Python", "FastAPI", "Hugging Face", "Pydantic", "Docker"],
    status: "in-development",
    links: {
      github: "https://github.com/LilyLBeristain",
    },
    flagship: false,
  },
];
