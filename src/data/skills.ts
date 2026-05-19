export type SkillCategory = {
  label: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    label: "AI / ML",
    skills: ["PyTorch", "OpenCV", "Scikit-learn", "Hugging Face", "NumPy", "Pandas"],
  },
  {
    label: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "C"],
  },
  {
    label: "Infrastructure",
    skills: ["Docker", "GCP", "AWS", "Git", "Linux"],
  },
  {
    label: "Backend",
    skills: ["FastAPI", "Node.js", "REST APIs", "PostgreSQL", "MongoDB"],
  },
  {
    label: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
];
