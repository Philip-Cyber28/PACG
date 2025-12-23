import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen px-8 md:px-20 py-16 font-anta mt-3 cursor-default"
    >
      <motion.div
        className="max-w-4xl mx-auto"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.h2
          variants={titleVariants}
          className="text-3xl md:text-4xl font-bold mt-5"
        >
          About <span className="text-orange-500 inline-block">me</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          className="space-y-6 text-gray-700 mt-5 text-lg"
        >
          <motion.p variants={itemVariants} className="relative pl-4">
            <span className="absolute left-0 top-0 w-1 h-full bg-orange-500 rounded-full" />
            I focus on building{" "}
            <span
              className="text-orange-500 font-semibold"
              style={{ display: "inline-block" }}
            >
              production-ready web applications
            </span>
            , not just UI demos.
          </motion.p>

          <motion.p variants={itemVariants} className="relative pl-4">
            <span className="absolute left-0 top-0 w-1 h-full bg-orange-500 rounded-full" />
            My projects involve real workflows such as{" "}
            <span className="text-orange-500 font-semibold">OCR-based API</span>{" "}
            data extraction, API development with
            <span className="text-orange-500 font-semibold"> FastAPI</span>,
            Dockerized backends, and cloud deployments on{" "}
            <span className="text-orange-500 font-semibold">Vercel</span> and{" "}
            <span className="text-orange-500 font-semibold">Render</span>.
          </motion.p>

          <motion.p variants={itemVariants} className="relative pl-4">
            <span className="absolute left-0 top-0 w-1 h-full bg-orange-500 rounded-full" />
            I am a{" "}
            <span className="text-orange-500 font-semibold">collaborative</span>{" "}
            and <span className="text-orange-500 font-semibold">adaptable</span>{" "}
            team member, with strong{" "}
            <span className="text-orange-500 font-semibold">
              problem-solving
            </span>{" "}
            and{" "}
            <span className="text-orange-500 font-semibold">communication</span>{" "}
            skills. I enjoy learning from peers, tackling challenges, and
            contributing to projects that have real impact.
          </motion.p>

          <motion.p variants={itemVariants} className="relative pl-4">
            <span className="absolute left-0 top-0 w-1 h-full bg-orange-500 rounded-full" />
            When I'm not coding, I enjoy{" "}
            <span className="text-orange-500 font-semibold">
              watching tech videos to stay updated
            </span>
            ,{" "}
            <span className="text-orange-500 font-semibold">playing games</span>
            , hitting the{" "}
            <span className="text-orange-500 font-semibold">gym</span>, or{" "}
            <span className="text-orange-500 font-semibold">
              watching movies
            </span>
            . I believe balancing work and hobbies keeps me motivated and
            creative.
          </motion.p>

          <motion.p variants={itemVariants} className="relative pl-4">
            <span className="absolute left-0 top-0 w-1 h-full bg-orange-500 rounded-full" />
            I enjoy writing clean, maintainable code and building intuitive,
            high-performance user interfaces. I am currently seeking a junior
            frontend or full-stack position, and I am also open to other IT
            opportunities where I can grow my skills while contributing to
            real-world products.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="relative pl-4"
            whileHover={{ scale: 1.02 }}
          >
            <span
              className="absolute left-0 top-0 w-1 h-full bg-orange-500 rounded-full"
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 0.5, delay: 1.05 }}
            />
            <p className="font-medium text-gray-800">
              Bachelor of Science in{" "}
              <span className="text-orange-500">Computer Science</span> — STI
              College of Bacoor, Philippines, 2025
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
