import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaLaptopCode } from "react-icons/fa";
import {
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiNextdotjs,
  SiHono,
  SiCloudflare,
  SiPostgresql,
  SiClaude,
} from "react-icons/si";

const About = () => {
  return (
    <section className="w-full min-h-screen bg-[#1C1A1A] flex justify-center py-5 px-4">
      <div className="w-full max-w-6xl text-white">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold mb-10 border-b-2 border-violet-500 pb-2 text-center md:text-left"
        >
          About Me
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid lg:grid-cols-2 3xl:grid-cols-1 gap-10"
        >
          {/* Text Section */}
          <div className="text-[#bfb7b7] leading-relaxed text-[15px] 3xl:text-[20px]">
            <p className="mb-4">
              I'm <b className="text-violet-500">Sammy Navarro</b>, a dedicated
              full-stack software engineer with a strong passion for building
              impactful, user-focused digital experiences. I bring a blend of
              creativity, technical skill, and attention to detail to every
              project I work on.
            </p>
            <p className="mb-4">
              In my current work I build a <b>multi-tenant SaaS</b> application
              with <b>Next.js</b>, <b>Hono</b>, and <b>Cloudflare</b>, backed
              by <b>Neon Postgres</b>. I also use{" "}
              <b>React</b>, <b>Node.js</b>, <b>MySQL</b>, and <b>MongoDB</b> for
              building responsive, scalable, and efficient applications. I use
              Git and GitHub daily for version control and team collaboration,
              and I use <b>Claude</b> to iterate faster, from prototyping ideas
              to shipping features.
            </p>
            <p className="mb-4">
              Beyond the web, I build robotics projects, including a waste
              management robot, and I run Creator Link, a live platform for
              creators at creator-link.app.
            </p>
            <p>
              My goal is to create software that's functional, intuitive, and
              impactful, helping both users and teams succeed in the
              ever-evolving tech landscape.
            </p>
          </div>

          {/* Cards Section */}
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#252323] p-5 rounded-xl shadow-lg shadow-violet-500/20"
            >
              <FaLaptopCode className="text-violet-400 text-4xl mb-3" />
              <h3 className="text-lg font-semibold mb-2">Who I Am</h3>
              <p className="text-[#bfb7b7] text-sm">
                A full-stack developer focused on crafting modern web
                applications that blend creativity and performance.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#252323] p-5 rounded-xl shadow-lg shadow-violet-500/20"
            >
              <FaNodeJs className="text-green-400 text-4xl mb-3" />
              <h3 className="text-lg font-semibold mb-2">What I Do</h3>
              <p className="text-[#bfb7b7] text-sm">
                I build multi-tenant SaaS platforms with secure, scalable
                backends using Hono, Node.js, and Postgres, with strict data
                isolation between tenants.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#252323] p-5 rounded-xl shadow-lg shadow-violet-500/20"
            >
              <FaReact className="text-cyan-400 text-4xl mb-3" />
              <h3 className="text-lg font-semibold mb-2">Frontend</h3>
              <p className="text-[#bfb7b7] text-sm">
                I create responsive and dynamic UIs using React and Tailwind CSS
                for seamless user experiences.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#252323] p-5 rounded-xl shadow-lg shadow-violet-500/20"
            >
              <SiTailwindcss className="text-sky-400 text-4xl mb-3" />
              <h3 className="text-lg font-semibold mb-2">Tech Stack</h3>
              <div className="flex flex-wrap items-center gap-3 text-2xl text-gray-400">
                <SiNextdotjs title="Next.js" />
                <SiHono title="Hono" />
                <SiCloudflare title="Cloudflare" />
                <SiPostgresql title="Neon Postgres" />
                <FaNodeJs title="Node.js" />
                <SiMysql title="MySQL" />
                <SiMongodb title="MongoDB" />
                <SiClaude title="Claude" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
