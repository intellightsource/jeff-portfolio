import { motion } from "framer-motion";

import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
import WorkSlider from "../../components/WorkSlider";
import { fadeIn } from "../../variants";

const highlights = [
  { value: "40+", label: "Projects shipped" },
  { value: "11+", label: "Years of experience" },
  { value: "4", label: "Core industries" },
];

const Work = () => {
  return (
    <div className="h-full bg-primary/30 py-32 xl:py-36 flex items-center">
      <Circles />
      <div className="container mx-auto px-4">
        <div className="flex flex-col xl:flex-row gap-x-10">
          {/* text */}
          <div className="text-center flex xl:w-[28vw] flex-col xl:text-left mb-6 xl:mb-0">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 xl:mt-8"
            >
              Selected work <span className="text-accent">.</span>
            </motion.h2>

            <motion.p
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-6 max-w-[420px] mx-auto xl:mx-0 text-white/70"
            >
              Production AI products, full-stack platforms, and data-heavy
              systems shipped across e-commerce, e-learning, fintech,
              healthcare, and workflow automation — from quick MVPs to
              microservices handling millions of requests per minute.
            </motion.p>

            {/* highlight stats */}
            <motion.div
              variants={fadeIn("up", 0.5)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="hidden xl:grid grid-cols-3 gap-3 max-w-[420px] mb-6"
            >
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-lg bg-white/[0.04] border border-white/10 p-3"
                >
                  <div className="text-accent text-xl xl:text-2xl font-extrabold">
                    {h.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.1em] text-white/60 leading-tight mt-1">
                    {h.label}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.p
              variants={fadeIn("up", 0.6)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="hidden xl:block text-xs text-white/40 max-w-[420px]"
            >
              Use the arrows, dots, or swipe to browse all 12 case studies →
            </motion.p>
          </div>

          {/* slider */}
          <motion.div
            variants={fadeIn("down", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full xl:flex-1 xl:max-w-[68%]"
          >
            <WorkSlider />
          </motion.div>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Work;
