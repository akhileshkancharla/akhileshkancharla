export const profile = {
  name: "Akhilesh Kancharla",
  positioning: "AI Engineering · Machine Learning · Systems",
  introduction: "I build machine learning systems and the data pipelines, evaluation tools, and applications that make them usable.",
  about: "Studying computer science at MGIT and data science at IIT Madras has shaped how I approach engineering. I moved from numerical methods and statistical experiments into computer vision and institutional data systems. Work on semiconductor images and academic records taught me to make the data, assumptions, and failure cases visible alongside the results.",
  email: "akhileshkancharla5@gmail.com",
  location: "Hyderabad, India",
  availability: "Open to AI engineering internships, research collaborations, and applied machine learning projects.",
  social: {
    github: "https://github.com/akhileshkancharla",
    linkedin: "https://www.linkedin.com/in/akhileshkancharla/",
    email: "mailto:akhileshkancharla5@gmail.com",
  },
} as const;

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://akhileshkancharla.pages.dev",
  title: "Akhilesh Kancharla — AI Engineering, Machine Learning & Systems",
  description: "AI engineering, applied machine learning, and systems work by Akhilesh Kancharla, including research, engineering case studies, and a résumé.",
} as const;
