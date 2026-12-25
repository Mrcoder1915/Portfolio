import { motion } from "framer-motion";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { ProjectData } from "../projectData.js";

const Project = () => {
  return (
    <section className="w-full min-h-screen bg-[#1C1A1A] flex justify-center py-5 px-4">
      <div className="w-full max-w-6xl text-white">
        <div className="text-3xl font-semibold mb-10 border-b-2 border-violet-500 pb-2">
          Projects
        </div>

        <div className="flex flex-col gap-8 pb-10">
          {ProjectData.map((p, i) => (
            <motion.article
              key={p.project_id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl overflow-hidden bg-[#252323] border border-white/5 shadow-xl shadow-violet-500/10"
            >
              <div
                className={`relative h-40 sm:h-48 md:h-64 bg-gradient-to-br ${p.accent} flex items-center justify-center overflow-hidden`}
              >
                {p.project_screenshots ? (
                  <div className="absolute inset-x-0 top-12 bottom-0 flex justify-center items-start gap-3 sm:gap-6 px-4">
                    {p.project_screenshots.map((src, n) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${p.project_title} screenshot ${n + 1}`}
                        className="w-1/4 max-w-44 rounded-t-xl shadow-2xl transition-transform duration-500 group-hover:-translate-y-2"
                      />
                    ))}
                  </div>
                ) : p.project_image ? (
                  <img
                    src={p.project_image}
                    alt={`${p.project_title} screenshot`}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute -bottom-12 -right-8 w-56 h-56 rounded-full bg-black/20 blur-2xl" />
                    <p.icon className="relative text-white/90 text-7xl md:text-8xl drop-shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" />
                  </>
                )}
                <span className="absolute top-4 left-4 text-xs font-medium bg-black/40 backdrop-blur px-3 py-1 rounded-full">
                  {p.project_tag}
                </span>
              </div>

              <div className="p-4 sm:p-6 flex flex-col gap-4">
                <h2 className="text-xl sm:text-2xl font-semibold break-words">{p.project_title}</h2>
                <p className="text-[#bfb7b7] leading-relaxed text-[15px]">
                  {p.project_description}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {p.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs text-violet-300 bg-violet-500/10 border border-violet-500/30 px-3 py-1 rounded-full"
                    >
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap items-center gap-4 text-2xl text-violet-400">
                    {p.technology.map((t) => (
                      <t.icon key={t.name} title={t.name} />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                  {p.project_github && (
                    <a href={p.project_github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm border border-violet-500 text-violet-300 hover:bg-violet-500 hover:text-white transition">
                      <FaGithub /> Repository
                    </a>
                  )}
                  {p.project_link && (
                    <a
                      href={p.project_link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-400 hover:to-indigo-400 transition"
                    >
                      Visit {p.project_link_label} <FaArrowRight />
                    </a>
                  )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
