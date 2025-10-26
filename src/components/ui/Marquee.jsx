"use client";
import { motion } from "framer-motion";

const Marquee = () => {
  return (
    <section
      data-scroll
      data-scroll-speed="4" // faster than Hero
      className="w-full rounded-t-[25px] bg-dark-green py-[7vw] relative z-20 -top-15 h-fit"
    >
      <div className="flex items-center border-y-[2px] border-[#5d817c] whitespace-nowrap overflow-hidden">
        <motion.h1
          initial={{ x: "0%" }}
          animate={{ x: "-100%" }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="uppercase text-[24vw] text-white font-founders inline -mt-14 -mb-5 leading-none tracking-tight pr-[5vw]"
        >
          We are Medixa
        </motion.h1>
        <motion.h1
          initial={{ x: "0%" }}
          animate={{ x: "-100%" }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="uppercase text-[24vw] text-white font-founders inline -mt-14 -mb-5 leading-none tracking-tight pr-[5vw]"
        >
          We are Medixa
        </motion.h1>
        <motion.h1
          initial={{ x: "0%" }}
          animate={{ x: "-100%" }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="uppercase text-[24vw] text-white font-founders inline -mt-14 -mb-5 leading-none tracking-tight pr-[5vw]"
        >
          We are Medixa
        </motion.h1>
      </div>
    </section>
  );
};

export default Marquee;
