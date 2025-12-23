import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaPython, FaRobot } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      id="home"
      initial="hidden"
      animate="visible"
      className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center gap-10 px-8 md:px-20 py-20 md:py-0 font-anta cursor-default"
    >
      <motion.div
        variants={imageVariants}
        className="order-1 md:order-2 flex justify-center"
      >
        <motion.div
          className="relative w-64 h-64 md:w-96 md:h-96 group"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <motion.div
            className="absolute inset-0 rounded-full bg-linear-to-r from-orange-400 to-orange-600 blur-2xl opacity-30"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.img
            src="/profile2.png"
            alt="Profile"
            className="absolute inset-0 w-full h-full object-cover rounded-full border-4 border-orange-500 transition-opacity duration-300 group-hover:opacity-0 shadow-2xl"
            initial={{ rotate: -5 }}
            whileHover={{ rotate: 0 }}
          />

          <motion.img
            src="/profile4.png"
            alt="Profile Hover"
            className="absolute inset-0 w-full h-full object-cover rounded-full border-4 border-orange-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100 shadow-2xl"
            initial={{ rotate: 5 }}
            whileHover={{ rotate: 0 }}
          />
        </motion.div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        className="order-2 md:order-1 flex flex-col justify-center items-center text-center md:items-start md:text-left space-y-4"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold"
        >
          Hi! I'm{" "}
          <motion.span
            className="text-orange-500 inline-block"
            whileHover={{ scale: 1.05, rotate: [-1, 1, -1, 0] }}
            transition={{ duration: 0.3 }}
          >
            Philip Andrew
          </motion.span>
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-600"
        >
          Junior Developer
        </motion.h2>

        <motion.p variants={itemVariants} className="text-gray-600 max-w-md">
          I build modern web applications using{" "}
          <motion.span
            className="text-orange-500 font-semibold"
            whileHover={{ scale: 1.05 }}
            style={{ display: "inline-block" }}
          >
            React, Tailwind,
          </motion.span>{" "}
          and{" "}
          <motion.span
            className="text-orange-500 font-semibold"
            whileHover={{ scale: 1.05 }}
            style={{ display: "inline-block" }}
          >
            Python FastAPI
          </motion.span>
          . Passionate about clean UI, scalable backend, and AI-powered
          solutions.
        </motion.p>

        <motion.div className="flex gap-6 pt-6" variants={itemVariants}>
          {[
            {
              icon: <FaReact size={50} className="text-blue-500" />,
              label: "React",
            },
            {
              icon: <RiTailwindCssFill size={50} className="text-purple-500" />,
              label: "Tailwind",
            },
            {
              icon: <FaPython size={50} className="text-yellow-400" />,
              label: "Python",
            },
            {
              icon: <FaRobot size={50} className="text-pink-500" />,
              label: "AI",
            },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              className="flex flex-col items-center gap-1"
              whileHover={{ y: -5 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.2,
              }}
            >
              <span className="text-3xl">{item.icon}</span>
              <span className="text-xs text-gray-500">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Home;
