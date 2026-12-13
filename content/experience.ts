import type { TimelineItem } from "@/types/content";

export const experience: TimelineItem[] = [
  {
    organization: "AxplusB Technologies",
    role: "AI Research Intern",
    period: "2026–present",
    description: "Evaluate how AI agents retrieve relevant code and documents, and prototype ways for agents to reuse context and trace answers to supporting evidence.",
    highlights: [
      "Compared lexical, semantic, hybrid, and graph-assisted retrieval on accuracy, latency, and evidence coverage.",
      "Prototyped context retrieval with source traceability and tested how retrieval behaviour changed across tasks.",
      "Integrated retrieval prototypes with APIs and used regression tests and failure analysis to document where they performed reliably.",
    ],
  },
];

export const education: TimelineItem[] = [
  {
    organization: "Mahatma Gandhi Institute of Technology",
    role: "B.Tech in Computer Science and Engineering",
    period: "2024–2028",
    description: "CGPA 8.94/10",
  },
  {
    organization: "IIT Madras",
    role: "BS in Data Science and Applications",
    period: "2024–2028",
    description: "CGPA 8.00/10",
  },
];
