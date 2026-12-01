import { motion } from "framer-motion";
import Laptop from "./laptop.js";

const profile = () => {
  return (
    <section className="relative w-full md:w-[50%] 3xl:w-[989px] h-[100vh] bg-[radial-gradient(ellipse_at_top,#2a1f4d_0%,#1C1A1A_65%)] flex flex-col justify-center md:fixed flex-1 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/20 blur-3xl rounded-full pointer-events-none" />
      <div className="flex-1">
        <Laptop />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-52 flex flex-col items-center gap-2 px-4 text-center"
      >
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Sammy
          </span>
        </h1>
        <p className="text-violet-300 text-lg">
          Software Engineer · Robotics Builder
        </p>
        <p className="text-[#bfb7b7] text-sm max-w-md">
          Building web platforms like Creator Link and robots that make waste
          management smarter.
        </p>
      </motion.div>
    </section>
  );
};

export default profile;
