import React, { useState, useRef } from "react";
import { FaFacebook, FaGoogle, FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, useInView } from "framer-motion";

const leftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const rightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Contacts = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `Portfolio Contact from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;

    window.location.href = `mailto:pacguiritan@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      ref={ref}
      id="contacts"
      className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center gap-12 px-8 md:px-20 py-24 md:py-0 font-anta"
    >
      {/* TEXT & SOCIALS */}
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={leftVariants}
        className="flex flex-col items-center text-center md:items-start md:text-left gap-6"
      >
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          Let’s build something <br className="hidden md:block" /> great
          together
        </h2>

        <p className="text-gray-600 max-w-md text-base md:text-lg">
          I’m always open to discussing new opportunities, collaborations, or
          just having a friendly chat. Feel free to reach out.
        </p>

        <div className="flex gap-6 text-gray-700">
          <a
            href="https://www.facebook.com/philip.andrew.736973"
            target="_blank"
            rel="noreferrer"
            className="hover:text-orange-500 transition"
          >
            <FaFacebook size={32} />
          </a>
          <a
            href="mailto:pacguiritan@gmail.com"
            className="hover:text-orange-500 transition"
          >
            <FaGoogle size={32} />
          </a>
          <a
            href="https://www.linkedin.com/in/philip-andrew-guiritan"
            target="_blank"
            rel="noreferrer"
            className="hover:text-orange-500 transition"
          >
            <FaLinkedin size={32} />
          </a>
          <a
            href="https://github.com/Philip-Cyber28"
            target="_blank"
            rel="noreferrer"
            className="hover:text-orange-500 transition"
          >
            <FaGithub size={32} />
          </a>
        </div>
      </motion.div>

      {/* FORM */}
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={rightVariants}
        className="bg-gray-700 shadow-xl rounded-2xl p-6 md:p-8 w-full max-w-md mx-auto md:ml-auto text-white"
      >
        <h3 className="text-xl md:text-2xl font-semibold mb-6">
          Send me a message
        </h3>

        <form
          className="flex flex-col gap-4 text-gray-900"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="border rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="border rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500"
            onChange={handleChange}
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="border rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
            onChange={handleChange}
          />

          <button
            type="submit"
            className="bg-orange-500 text-white py-3 rounded-md font-bold hover:bg-orange-600 transition shadow-lg active:scale-[0.98]"
          >
            Send Message
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default Contacts;
