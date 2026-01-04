import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const PROJECTS = [
  {
    title: "AI Job Tracker",
    description:
      "An AI-powered job tracker using Python, GroqAI, and ReactJS to help users manage, analyze, and prioritize job opportunities effectively.",
    tech: ["Python", "ReactJS", "AI", "GroqAI", "Web App"],
    demo: "https://ai-job-tracker-sooty.vercel.app/",
    github: "https://github.com/Philip-Cyber28/ai-job-tracker",
  },
  {
    title: "Smart Expense Tracker",
    description:
      "A React + Python FastAPI app that tracks expenses, categorizes them using OCR and ML, and stores data in PostgreSQL. Dockerized and deployed on Render.",
    tech: ["React", "FastAPI", "Python", "PostgreSQL", "Docker", "ML", "OCR"],
    demo: "https://smart-expense-tracker-eight-dun.vercel.app/",
    github: "https://github.com/Philip-Cyber28/smart-expense-tracker",
  },
  {
    title: "Thesis – Fleet Management",
    description:
      "An IoT-based fleet management system using ESP32 sensors, Firebase, and ReactJS to monitor vehicles in real-time. Demonstrates embedded systems and full-stack integration.",
    tech: ["ESP32", "Firebase", "ReactJS", "IoT", "Sensors"],
    demo: "",
    github: "https://github.com/Philip-Cyber28/FleetManagementBuild",
  },
  {
    title: "Enterprise Network HomeLab",
    description:
      "Virtualized enterprise IT infrastructure with pfSense firewall, Active Directory domain services, and multi-VLAN network segmentation demonstrating production-ready IT and security skills.",
    tech: [
      "pfSense",
      "Windows Server 2022",
      "Active Directory",
      "Virtual box",
      "IIS",
      "DNS/DHCP",
    ],
    demo: "",
    github: "https://github.com/Philip-Cyber28/enterprise-network-simulation",
  },
  {
    title: "Accentrex Inquiry",
    description:
      "A React app with Excel & Google Apps Script backend for handling inquiries.",
    tech: ["React", "Google Apps Script", "Excel"],
    demo: "https://accentrex-web.vercel.app/",
    github: "https://github.com/Philip-Cyber28/AccentrexWeb",
  },
  {
    title: "Stressoar",
    description:
      "A stress info website platform for tracking mental well-being.",
    tech: ["Wix"],
    demo: "https://stressoar815.wixsite.com/my-site-4",
    github: "",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 16,
    },
  },
};

const titleVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="min-h-screen px-8 py-16 font-anta">
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="max-w-5xl mx-auto cursor-default"
      >
        <motion.h2
          variants={titleVariants}
          className="text-3xl md:text-4xl mt-3 font-bold text-center mb-10"
        >
          Projects
        </motion.h2>

        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-10"
        >
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-gray-700 rounded-2xl p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-semibold text-orange-500 mb-3">
                {project.title}
              </h3>

              <p className="text-white mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-orange-500 text-white px-2 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition"
                  >
                    Live Demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 text-white px-3 py-1 rounded-lg hover:bg-gray-900 transition"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
