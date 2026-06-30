import Link from "next/link";
import { useState } from "react";
import { BsArrowLeft, BsArrowRight, BsArrowUpRight } from "react-icons/bs";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/navigation";

const projects = [
  {
    title: "JustEnoughPrep — AI Education Platform",
    role: "Full-Stack AI Engineer",
    industry: "EdTech",
    description:
      "Designed a personal AI tutor backed by syllabus-grounded retrieval, autograded quizzes, and a WaniKani-inspired spaced-repetition notecard system with 10 mastery levels. Generates personalized daily study plans based on exam timeline and learner progress.",
    stack: ["React", "Node.js", "Python", "AWS", "LLM", "NLP"],
    link: "https://justenoughprep.com/",
  },
  {
    title: "Lord Abbett — Analytical Platform & Rule Engine",
    role: "Senior Software Engineer",
    industry: "FinTech · Asset Management",
    description:
      "Led a Python and GraphQL microservices platform for $202B AUM investment firm. Reduced rule-engine execution from 2 hours to under 10 minutes using LLVM JIT, PyPy, Hazelcast caching, and Elasticsearch vendor lookups. Streamed real-time data via Kafka and deployed on Kubernetes with Istio.",
    stack: [
      "Python",
      "GraphQL",
      "Kafka",
      "Elasticsearch",
      "PostgreSQL",
      "Kubernetes",
      "Istio",
    ],
    link: "https://www.lordabbett.com/",
  },
  {
    title: "Mercado Libre — Recommendation Microservice",
    role: "Senior Software Engineer",
    industry: "E-Commerce · LatAm Marketplace",
    description:
      "Managed a high-impact recommendation microservice handling 3 million requests per minute across Latin America's largest marketplace. Partnered with UX and Product to redesign company-wide recommendation logic and mentored engineers through technical reviews.",
    stack: [
      "Node.js",
      "Python",
      "Microservices",
      "Kafka",
      "Redis",
      "Elasticsearch",
    ],
    link: "https://www.mercadolibre.com/",
  },
  {
    title: "Reggora — Appraisal Management Platform",
    role: "Senior Backend Engineer",
    industry: "FinTech · Real Estate",
    description:
      "Refactored a monolithic Python Flask appraisal-management platform into modular services on AWS. Built Celery + RabbitMQ + ReportLab pipelines, a Selenium-based crawler into MongoDB, and Dockerized environments deployed via Jenkins/GitLab.",
    stack: ["Python", "Flask", "AWS", "Terraform", "Celery", "RabbitMQ", "MongoDB"],
    link: "https://www.reggora.com/",
  },
  {
    title: "ninjachefs — Generative AI Recipe Platform",
    role: "Full-Stack AI Engineer (Open Source · 75★)",
    industry: "Consumer · Open Source",
    description:
      "Generative-AI recipe-sharing app that auto-writes intros, sorts ingredients, classifies dietary type, and illustrates cover art with DALL·E 2. Includes AI spam filtration, allergen insights, and asynchronous submission processing with polling-based status updates.",
    stack: ["GPT-3.5", "DALL·E 2", "React", "Node.js"],
    link: "https://projects.dhruv.tech/p/ninjachefs/",
  },
  {
    title: "Micap AI — AI Assistant & Copilot Suite",
    role: "Senior Software Engineer",
    industry: "Real Estate · Education · Internal Knowledge",
    description:
      "Designed AI-first product prototypes combining prompts, tools, retrieval, memory, and structured outputs. Built RAG and PrivateGPT-style interfaces over internal knowledge sources with lightweight eval checks, trace review, and failure handling to reduce hallucination risk.",
    stack: [
      "React",
      "Node.js",
      "Python",
      "OpenAI",
      "Anthropic Claude",
      "RAG",
      "PostgreSQL",
    ],
  },
  {
    title: "Chaptr — Generative AI Storytelling",
    role: "Lead AI Engineer",
    industry: "E-Learning · Publishing",
    description:
      "Engineered an AI-driven bedtime story app for children using event-driven architecture on GCP. Combined GPT-4 narrative generation with Stable Diffusion image generation, solved character consistency for branded characters, and added human-in-the-loop review before publishing.",
    stack: [
      "GPT-4",
      "Stable Diffusion",
      "Firestore",
      "Cloud Functions",
      "React",
      "Node.js",
    ],
  },
  {
    title: "Modern Health — PrivateGPT over Notion",
    role: "Senior Engineer · Health Plan Integration",
    industry: "HealthTech · Mental Wellness",
    description:
      "Built a PrivateGPT/Flask/React app that ingested Modern Health's Notion repository and exposed a ChatGPT-like interface for internal knowledge retrieval. Also led Health Plan Integration work enabling the platform to accept insurance across React, React Native, Django, and Flask services.",
    stack: ["Python", "Flask", "Django", "React", "React Native", "PrivateGPT"],
  },
  {
    title: "AgentCoach.ai — AI Coach for Realtors",
    role: "Full-Stack AI Engineer",
    industry: "Real Estate · SaaS",
    description:
      "Built an AI-powered website offering personalized real-estate sales advice via fine-tuned GPT-4, plus an automated daily motivation system that pairs branded DALL·E imagery with curated quotes delivered by email/SMS. Includes coach integration, CMS, and premium subscription flow.",
    stack: ["React", "Node.js", "Django", "GPT-4", "DALL·E", "PostgreSQL", "AWS"],
  },
  {
    title: "SmartNews — LLM-Powered News Recommendation",
    role: "Senior Engineer",
    industry: "Consumer Mobile · Media",
    description:
      "Contributed to a React Native news app with 4M+ daily active users, powered by a state-of-the-art recommendation system and multiple LLMs for ranking, summarization, and personalization.",
    stack: ["React Native", "LLM", "Recommendation Systems"],
  },
  {
    title: "Livegistics — Waste-Logistics",
    role: "Founding Engineer · System Design",
    industry: "Logistics · B2B SaaS",
    description:
      "Designed and shipped a QR-code-based check-in MVP for waste-disposal trucks, replacing pen-and-paper workflows. Reduced check-in from ~2 minutes to 15 seconds and helped the company secure $6M in seed funding on the back of the prototype.",
    stack: ["React", "GCP", "Cloud Firestore", "Cloud Functions"],
  },
];

const ProjectCard = ({ project }) => (
  <article className="h-full flex flex-col justify-between rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-accent/60 transition-all duration-300 p-5 xl:p-6 group">
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mb-2">
        <span className="text-[10px] xl:text-[11px] uppercase tracking-[0.15em] text-accent font-semibold">
          {project.industry}
        </span>
      </div>

      <h3 className="text-lg xl:text-xl font-semibold leading-snug mb-1 group-hover:text-accent transition-colors duration-300">
        {project.title}
      </h3>
      <div className="text-[11px] xl:text-xs text-white/50 uppercase tracking-[0.12em] mb-3">
        {project.role}
      </div>

      <p className="text-[13px] xl:text-sm text-white/70 leading-relaxed mb-4">
        {project.description}
      </p>
    </div>

    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-[10px] xl:text-[11px] px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-white/70"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.link && (
        <Link
          href={project.link}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-x-1.5 text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-accent transition-colors w-fit"
        >
          View live <BsArrowUpRight aria-hidden />
        </Link>
      )}
    </div>
  </article>
);

const WorkSlider = () => {
  const total = projects.length;
  const [current, setCurrent] = useState(1);
  const [perView, setPerView] = useState(1);

  // last visible project index in the viewport
  const visibleEnd = Math.min(current + perView - 1, total);

  return (
    <div className="w-full flex flex-col">
      <Swiper
        spaceBetween={20}
        pagination={{ clickable: true, el: ".project-pagination" }}
        navigation={{
          prevEl: ".project-prev",
          nextEl: ".project-next",
        }}
        modules={[Pagination, Navigation]}
        slidesPerView={1.05}
        breakpoints={{
          768: { slidesPerView: 2.1, spaceBetween: 20 },
          1280: { slidesPerView: 2.15, spaceBetween: 22 },
        }}
        onSlideChange={(s) => setCurrent(s.realIndex + 1)}
        onBreakpoint={(_, opts) => setPerView(Math.floor(opts.slidesPerView))}
        onInit={(s) => setPerView(Math.floor(s.params.slidesPerView))}
        className="h-[470px] sm:h-[450px] xl:h-[470px] w-full"
      >
        {projects.map((project) => (
          <SwiperSlide key={project.title} className="!h-auto">
            <ProjectCard project={project} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* slider footer: counter + dots + arrows */}
      <div className="mt-5 flex items-center justify-between gap-4 px-1">
        {/* counter */}
        <div className="flex items-baseline gap-2 text-white/70 select-none">
          <span className="text-xl xl:text-2xl font-extrabold text-accent leading-none tabular-nums">
            {String(current).padStart(2, "0")}
            {perView > 1 && visibleEnd > current && (
              <span className="text-white/40">
                {"–"}
                {String(visibleEnd).padStart(2, "0")}
              </span>
            )}
          </span>
          <span className="text-[10px] xl:text-xs tracking-[0.2em] uppercase text-white/40">
            / {String(total).padStart(2, "0")} projects
          </span>
        </div>

        {/* pagination dots (center) */}
        <div className="project-pagination hidden sm:flex flex-1 justify-center !w-auto" />

        {/* arrows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous project"
            className="project-prev w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-accent hover:text-accent transition-colors"
          >
            <BsArrowLeft />
          </button>
          <button
            type="button"
            aria-label="Next project"
            className="project-next w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-accent hover:text-accent transition-colors"
          >
            <BsArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkSlider;
