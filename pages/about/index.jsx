import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "react-countup";
import {
  FaAws,
  FaDocker,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiApachekafka,
  SiElasticsearch,
  SiGo,
  SiGooglecloud,
  SiGraphql,
  SiKubernetes,
  SiNextdotjs,
  SiOpenai,
  SiPostgresql,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrain, TbBrandOpenai, TbRobot } from "react-icons/tb";

import Circles from "../../components/Circles";
import { fadeIn } from "../../variants";

//  data
export const aboutData = [
  {
    title: "skills",
    info: [
      {
        title: "Languages",
        icons: [FaPython, SiTypescript, FaJs, FaNodeJs, SiGo],
      },
      {
        title: "Frontend",
        icons: [FaReact, SiNextdotjs, SiTailwindcss, SiGraphql],
      },
      {
        title: "AI & Agents",
        icons: [SiOpenai, TbBrandOpenai, TbBrain, TbRobot],
      },
      {
        title: "Cloud & Data",
        icons: [
          FaAws,
          SiGooglecloud,
          FaDocker,
          SiKubernetes,
          SiApachekafka,
          SiPostgresql,
          SiRedis,
          SiElasticsearch,
        ],
      },
    ],
  },
  {
    title: "experience",
    info: [
      {
        title: "Lead AI Engineer",
        subtitle: "Micap AI — San Diego, CA",
        stage: "2024 — 2026",
      },
      {
        title: "Senior Software Engineer",
        subtitle: "Barbarians — San Diego, CA",
        stage: "2020 — 2024",
      },
      {
        title: "Senior Software Engineer",
        subtitle: "Webstacks — San Diego, CA",
        stage: "2015 — 2020",
      },
    ],
  },
  {
    title: "education",
    info: [
      {
        title: "B.S. Computer Science and Engineering",
        subtitle: "Arizona State University — Arizona, AZ",
        stage: "Aug 2011 — May 2015",
      },
    ],
  },
  {
    title: "certifications",
    info: [
      {
        title: "Google AI Essentials Specialization",
        subtitle: "Google",
        stage: "Issued May 2026",
      },
      {
        title: "Foundations of Project Management",
        subtitle: "Google",
        stage: "Issued Aug 2023",
      },
    ],
  },
];

const About = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left">
      <Circles />
      <div className="container mx-auto h-full flex flex-col items-center xl:flex-row gap-x-6">
        {/* text */}
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2"
          >
            From ambiguous ideas to <span className="text-accent">reliable</span>{" "}
            software.
          </motion.h2>
          <motion.p
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0"
          >
            11+ years building AI-enabled products, full-stack prototypes, and
            production systems across ecommerce, e-learning, fintech, and
            workflow automation. I combine product judgment with Python,
            TypeScript, React, Node.js, LLM APIs, RAG, and agent workflows to
            ship software that actually works in production.
          </motion.p>

          {/* counters */}
          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8"
          >
            <div className="flex flex-1 xl:gap-x-6">
              {/* experience */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={11} duration={5} />+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Years of experience.
                </div>
              </div>

              {/* projects */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={40} duration={5} />+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Projects delivered.
                </div>
              </div>

              {/* industries */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={4} duration={5} />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Industries served.
                </div>
              </div>

              {/* AI systems */}
              <div className="relative flex-1">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={15} duration={5} />+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  AI systems shipped.
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* info */}
        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="flex flex-col w-full xl:max-w-[48%] h-[480px]"
        >
          <div className="flex gap-x-4 xl:gap-x-8 mx-auto xl:mx-0 mb-4">
            {aboutData.map((item, itemI) => (
              <div
                key={itemI}
                className={`${
                  index === itemI &&
                  "text-accent after:w-[100%] after:bg-accent after:transition-all after:duration-300"
                } cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0`}
                onClick={() => setIndex(itemI)}
              >
                {item.title}
              </div>
            ))}
          </div>

          <div className="py-2 xl:py-6 flex flex-col gap-y-3 xl:gap-y-4 w-full">
            {aboutData[index].info.map((item, itemI) => {
              const hasIcons = !!item.icons?.length;

              if (hasIcons) {
                return (
                  <div
                    key={itemI}
                    className="flex flex-col md:flex-row gap-x-4 gap-y-2 items-center xl:items-start text-white/70"
                  >
                    <div className="font-light min-w-[110px] xl:text-left">
                      {item.title}
                    </div>
                    <div className="flex flex-wrap justify-center xl:justify-start gap-x-4 gap-y-2">
                      {item.icons.map((Icon, iconI) => (
                        <div key={iconI} className="text-2xl text-white">
                          <Icon />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={itemI}
                  className="w-full flex flex-col md:flex-row md:items-start md:justify-between gap-y-1 gap-x-6 text-white/70"
                >
                  <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="font-medium text-white">{item.title}</div>
                    {item.subtitle && (
                      <div className="text-sm text-white/55 font-light">
                        {item.subtitle}
                      </div>
                    )}
                  </div>
                  {item.stage && (
                    <div className="text-xs uppercase tracking-[0.15em] text-white/45 md:whitespace-nowrap md:mt-1">
                      {item.stage}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
