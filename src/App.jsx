import { motion, useScroll, useSpring } from "framer-motion";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SmoothScroll from "./components/SmoothScroll";
import Cursor from "./components/Cursor";

import About from "./About";
import Experience from "./Experience";
import Work from "./Work";
import Skills from "./Skills";
import NCC from "./NCC";
import Education from "./Education";
import Creative from "./Creative";
import Contact from "./Contact";

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <Cursor />
      <SmoothScroll />
      <Navbar />

      <main className="portfolio-main">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Skills />
        <NCC />
        <Education />
        <Creative />
      </main>

      <Contact />
    </>
  );
}

export default App;
