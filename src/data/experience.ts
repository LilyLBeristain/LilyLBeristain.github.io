export type Experience = {
  id: string;
  company: string;
  companyDescription: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    id: "ellucian",
    company: "Ellucian",
    companyDescription: "Enterprise ERP Software for Higher Education",
    role: "Associate Consultant",
    period: "Sep 2022 – Sep 2025",
    location: "Cholula, Mexico",
    bullets: [
      "Developed and maintained custom backend modules for 4 university clients within a large-scale enterprise ERP, implementing institution-specific business logic in PL/SQL and SQL across dev, staging, and production environments",
      "Supported 2 major enterprise go-live releases as on-site technical contributor, diagnosing and resolving production incidents in real time within a 30-person cross-functional team",
      "Validated database workflows through structured testing; participated in code reviews, version control branching, and coordinated release deployments serving institutions with 15,000–40,000+ enrolled students",
    ],
  },
  {
    id: "immersio",
    company: "Immersio",
    companyDescription: "EdTech startup — AI-powered language learning",
    role: "Fullstack Web Developer",
    period: "Feb 2020 – Sep 2022",
    location: "Remote, Canada",
    bullets: [
      "Built and shipped a full-stack language learning platform from prototype to production, contributing across 5+ product features including voice communication, interactive study modules, and a real-time student-teacher chat system",
      "Designed and deployed REST APIs supporting 3 distinct user roles and voice-to-backend communication for up to 100 concurrent users; owned deployment of the production web service end-to-end",
      "Designed MongoDB schemas and wrote aggregation queries for user progress tracking and multilingual content retrieval across multiple language tracks",
    ],
  },
];
