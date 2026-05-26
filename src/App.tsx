/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Internships from "./components/Internships";
import Projects from "./components/Projects";
import CertificationsAndAchievements from "./components/CertificationsAndAchievements";
import Contact from "./components/Contact";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="portfolio-app-root" className="min-h-screen bg-[#0d1117] text-[#e6edf3] font-sans antialiased overflow-x-hidden relative selection:bg-cyan-500/20 selection:text-cyan-200">
      
      {/* Floating Header */}
      <Header />

      {/* Main Sections Body Flow */}
      <main className="w-full">
        {/* Hero Welcome Zone */}
        <Hero />

        {/* Biography & Educational Path */}
        <About />

        {/* Filterable Skill Hubs */}
        <Skills />

        {/* Timelines of Experience */}
        <Internships />

        {/* Dynamic Project Sheets */}
        <Projects />

        {/* Certifications & Badges milestones */}
        <CertificationsAndAchievements />

        {/* Dispatch Console Hub */}
        <Contact />
      </main>

      {/* Scroll-To-Top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 bg-gradient-to-tr from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white rounded-xl shadow-lg border border-cyan-400/20 hover:border-cyan-400 transition-all cursor-pointer hover:scale-105"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}

