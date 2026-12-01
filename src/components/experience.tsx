import { motion } from "framer-motion";
const experience = () => {
  return (
    <section className="w-full min-h-[100vh] bg-[#1C1A1A] relative  flex justify-center">
      <motion.div
        className="w-full flex justify-center"
        initial={{ opacity: 0, y: -50 }} // start hidden and shifted down
        whileInView={{ opacity: 1, y: 0 }} // animate when in viewport
        viewport={{ amount: 0.4 }} // animate only once, when 50% visible
        transition={{ duration: 0.8 }}
        // className="w-full bg-[#1C1A1A]"
      >
        <div className="w-[95%] 3xl:w-[85%] text-[15px] 3xl:text-[20px]">
          <div className="w-full text-2xl px-5 py-2 mb-5 text-white border-b-2 border-violet-500">
            <h1>Experience</h1>
          </div>
          <div className="w-full p-5 h-[75%] flex pb-10 text-[#bfb7b7]">
            <p>
              <b className="text-violet-500">
                Software Engineer Enrolla | March 2026 - Present
              </b>{" "}
              <br />
              Software Engineer focused on architecting and scaling secure,
              multi-tenant web platforms. I specialize in building robust,
              type-safe applications using modern ecosystems like TypeScript,
              Next.js, and Hono to ensure optimal performance, strict data
              isolation, and highly responsive interfaces for every tenant.{" "}
              <br />
              <br />
              <b className="text-violet-500">
                Freelance Developer: Automated Scheduling & IoT Attendance |
                Client Projects
              </b>{" "}
              <br />
              Built an automated scheduling system and an IoT attendance system
              on client request. The attendance hardware runs on an Arduino
              Nano and uses Google Sheets as the database. I also developed the
              client&apos;s web attendance page and deployed it on Google
              Pages. Tech Stack: Arduino Nano, Google Sheets, Google Pages,
              React.js, Node.js <br />
              <br />
              <b className="text-violet-500">
                Programming Tutor Freelance | 2025{" "}
              </b>{" "}
              <br />
              Provide 1-on-1 and small group tutoring on web development
              fundamentals and project building. Teach HTML, CSS, JavaScript,
              React, Node.js, python and deployment best practices. Guide
              students through real-world coding exercises and project-based
              learning.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default experience;
