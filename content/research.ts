import type { ResearchItem } from "@/types/content";

export const research: ResearchItem[] = [
  {
    slug: "deterministic-pipelines-vs-llms",
    title: "Automated T-Sheet Ingestion and Reconciliation Pipeline",
    topic: "First author · IEEE SPAC-AID 2026",
    status: "Accepted · awaiting IEEE Xplore publication",
    summary: "The conference organizers forwarded the accepted paper to IEEE for publication. The paper is not yet available on IEEE Xplore. Read the camera-ready PDF in the meantime. The study compares deterministic and LLM-based academic-record extraction on clean and malformed inputs, measuring omissions, unsupported values, latency and cost alongside record-level accuracy.",
    paperPdf: "/automated-t-sheet-ingestion-and-reconciliation-pipeline.pdf",
    link: "https://github.com/akhileshkancharla/Automated-T-Sheet-Ingestion-and-Reconciliation-Pipeline",
    projectSlug: "vantage",
  },
  {
    slug: "adaptive-spiking-neural-networks",
    title: "Adaptive Spiking Neural Networks (A-SNN)",
    topic: "Collaborative research",
    status: "Ongoing · manuscript in preparation",
    summary: "The AMMC research workspace investigates adaptive state and memory in spiking neural networks using controlled benchmarks and causal audits. The documented Evidence-1 runs fell short of their registered accuracy and numerical-fidelity gates.",
    link: "https://github.com/FaisalTabrez/A-SNN",
  },
  {
    slug: "sfr-material-swelling",
    title: "Irradiation-induced volume change in fast-reactor materials",
    topic: "Materials ML",
    status: "Exploratory research",
    summary: "Compares models on digitized irradiation measurements using held-out source series and facility-transfer splits. Independent specimen-level data are still needed to validate transfer and quantify uncertainty.",
    projectSlug: "sfr-void-swelling-ml",
  },
  {
    slug: "sem-image-restoration",
    title: "Controlled evaluation of SEM image restoration",
    topic: "Computer vision experiments",
    status: "Project investigation",
    summary: "Investigated joint denoising, deblurring and super-resolution under controlled degradations. Evaluation used PSNR and SSIM to compare image similarity under those conditions. Restored microstructures remain model estimates.",
    projectSlug: "semirestore",
  },
  {
    slug: "business-entity-resolution",
    title: "Candidate coverage in business entity resolution",
    topic: "Retrieval and matching experiments",
    status: "Project investigation",
    summary: "Audited truth pairs missed by a sparse baseline and evaluated selective retrieval for spelling variation, transliteration, incomplete addresses and candidate-cap truncation on a fixed grouped validation split.",
    projectSlug: "amazon-ml-challenge-2026",
  },
];
