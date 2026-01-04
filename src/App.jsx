import React, { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contacts from "./pages/Contacts";
import About from "./pages/About";

const App = () => {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView();
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);
  return (
    <>
      <Layout />
      <section
        id="home"
        className="flex justify-center min-h-screen items-center"
      >
        <Home />
      </section>
      <section
        id="about"
        className="flex justify-center min-h-screen items-center"
      >
        <About />
      </section>
      <section
        id="skills"
        className="flex justify-center min-h-screen items-center"
      >
        <Skills />
      </section>
      <section
        id="projects"
        className="flex justify-center min-h-screen items-center"
      >
        <Projects />
      </section>
      <section
        id="contacts"
        className="flex justify-center min-h-screen items-center"
      >
        <Contacts />
      </section>
      <Analytics />
    </>
  );
};

export default App;
