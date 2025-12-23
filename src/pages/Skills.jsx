import { useRef } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaLinux,
} from "react-icons/fa";
import { SiPostgresql, SiFirebase, SiFastapi } from "react-icons/si";
import { MdSecurity } from "react-icons/md";
import { motion, useInView } from "framer-motion";

const SKILLS = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-700" /> },
      { name: "CSS", icon: <FaCss3Alt className="text-purple-700" /> },
      { name: "JS", icon: <FaJs className="text-yellow-500" /> },
      { name: "REACT", icon: <FaReact className="text-blue-700" /> },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Python", icon: <FaPython className="text-yellow-500" /> },
      { name: "FastAPI", icon: <SiFastapi className="text-green-500" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-600" /> },
      { name: "Firebase", icon: <SiFirebase className="text-yellow-500" /> },
    ],
  },
  {
    title: "Foundations",
    items: [
      {
        name: "Linux (Fundamentals)",
        icon: <FaLinux className="text-gray-800" />,
      },
    ],
  },
  {
    title: "Cybersecurity",
    items: [
      {
        name: "TryHackMe – SOC Level 1 (Almost Completed)",
        icon: <MdSecurity className="text-red-500" />,
      },
    ],
  },
];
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

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <section
      ref={ref}
      className="min-h-screen px-8 md:px-20 py-16 font-anta cursor-default "
    >
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="max-w-4xl mx-auto"
      >
        <motion.h2
          variants={titleVariants}
          className="text-3xl md:text-4xl font-bold text-center md:mt-5"
        >
          Skills
        </motion.h2>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {SKILLS.map((category, idx) => (
            <motion.div
              variants={itemVariants}
              key={idx}
              className="bg-gray-700 rounded-2xl p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-semibold text-white mb-3 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.items.map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-center rounded-lg p-1 hover:bg-orange-500 transition"
                  >
                    <div className="text-2xl mr-2">{skill.icon}</div>
                    <p className="text-lg text-white">{skill.name}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-gray-500 mt-10 text-sm">
          * Skills are based on hands-on projects and continuous learning
        </p>
      </motion.div>
    </section>
  );
};

export default Skills;
