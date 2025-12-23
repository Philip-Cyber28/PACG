import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { User, FolderKanban, Cpu, Mail, Menu, X, Home } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "contacts"];

    const onScroll = () => {
      const scrolPos = window.scrollY + 120;

      for (let id of sections) {
        const section = document.getElementById(id);
        if (
          section &&
          scrolPos >= section.offsetTop &&
          scrolPos < section.offsetTop + section.offsetHeight
        ) {
          setActive(id);
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const linkClass = (id) =>
    `flex items-center gap-2 transition-colors duration-300 ${
      active === id
        ? "text-orange-500 border-b-2 border-orange-500"
        : "text-gray-700 hover:text-orange-400"
    }`;

  const mobileLinkClass = (id) =>
    `flex items-center gap-2 transition-colors duration-300 py-2 px-4 rounded-md ${
      active === id
        ? "text-orange-500 bg-orange-50"
        : "text-gray-700 hover:text-orange-400 hover:bg-gray-50"
    }`;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="border-b bg-background fixed top-0 w-full z-50 shadow-sm"
    >
      {/* MAIN BAR */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          <a href="#home" className="shrink-0">
            <span className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-anta">
              P <span className="text-orange-500">A</span> C G
            </span>
          </a>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex lg:space-x-10 md:space-x-6 font-anta text-sm lg:text-base">
            <a href="#home" className={linkClass("home")}>
              <Home size={18} />
              Home
            </a>
            <a href="#about" className={linkClass("about")}>
              <User size={18} />
              About
            </a>
            <a href="#skills" className={linkClass("skills")}>
              <Cpu size={18} />
              Skills
            </a>
            <a href="#projects" className={linkClass("projects")}>
              <FolderKanban size={18} />
              Projects
            </a>
            <a href="#contacts" className={linkClass("contacts")}>
              <Mail size={18} />
              Contacts
            </a>
          </div>

          <div className="hidden md:block flex-shrink-0">
            <Button asChild className="font-anta text-sm lg:text-base">
              <a href="#contacts">Hire me</a>
            </Button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="md:hidden flex-shrink-0">
            <Button
              className="text-orange-500 hover:text-orange-600"
              variant="ghost"
              size="icon"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-stretch bg-background py-4 px-4 gap-2 border-t">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className={mobileLinkClass("home")}
          >
            <Home size={18} />
            <span className="font-anta">Home</span>
          </a>
          <a
            href="#about"
            onClick={() => setMenuOpen(false)}
            className={mobileLinkClass("about")}
          >
            <User size={18} />
            <span className="font-anta">About</span>
          </a>
          <a
            href="#skills"
            onClick={() => setMenuOpen(false)}
            className={mobileLinkClass("skills")}
          >
            <Cpu size={18} />
            <span className="font-anta">Skills</span>
          </a>

          <a
            href="#projects"
            onClick={() => setMenuOpen(false)}
            className={mobileLinkClass("projects")}
          >
            <FolderKanban size={18} />
            <span className="font-anta">Projects</span>
          </a>

          <a
            href="#contacts"
            onClick={() => setMenuOpen(false)}
            className={mobileLinkClass("contacts")}
          >
            <Mail size={18} />
            <span className="font-anta">Contacts</span>
          </a>

          {/* MOBILE CTA */}
          <Button className="mt-2 font-anta w-full" asChild>
            <a href="#contacts" onClick={() => setMenuOpen(false)}>
              Hire me
            </a>
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
