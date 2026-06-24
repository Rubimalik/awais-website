"use client";

import { motion } from "framer-motion";
import AIAvatarOrbit from "../AIAvatarOrbit";

export default function ExperienceHero() {
  return (
    <section className="w-full overflow-hidden px-3 pb-8 pt-8 sm:px-6 sm:pt-10 lg:px-10 lg:pb-14 lg:pt-14">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-6 max-w-4xl text-center sm:mb-10 lg:mb-14"
      >
        <h1 className="text-4xl font-semibold leading-[0.95] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
          <span className="text-[#ff6a00]">My Journey</span>
        </h1>
      </motion.div>

      <div className="relative mx-auto h-[300px] w-full max-w-7xl overflow-visible min-[390px]:h-[330px] min-[430px]:h-[365px] sm:h-[480px] md:h-[585px] lg:h-auto">
        <div className="absolute left-1/2 top-0 w-[1220px] origin-top -translate-x-1/2 scale-[0.245] min-[390px]:scale-[0.27] min-[430px]:scale-[0.3] sm:scale-[0.43] md:scale-[0.53] lg:relative lg:left-auto lg:w-full lg:translate-x-0 lg:scale-100">
          <AIAvatarOrbit />
        </div>
      </div>
    </section>
  );
}