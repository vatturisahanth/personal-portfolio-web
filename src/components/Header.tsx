import { useState, useEffect } from "react";
import { PERSONAL_INFO } from "../data";
import { Menu, X, Github, Linkedin, MessageSquare, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Internships", href: "#internships" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0d1117]/80 backdrop-blur-md border-b border-[#21262d] py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Monogram Brand Entry */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-display font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-300">
            VS
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-white tracking-tight leading-none group-hover:text-cyan-400 transition-colors duration-200">
              Vatturi Sahanth
            </span>
            <span className="text-[10px] text-gray-400 font-mono mt-0.5 tracking-wider">
              Artificial Intelligence
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-all duration-200 relative py-1 hover:scale-102"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Social Icons & Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors duration-200"
            title="GitHub Portfolio"
          >
            <Github size={18} />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-[#0a66c2] hover:bg-gray-800 rounded-lg transition-colors duration-200"
            title="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="#contact"
            className="gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 hover:from-cyan-500/30 hover:to-indigo-500/30 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 text-xs font-mono rounded-lg flex items-center transition-all duration-300 shadow-sm"
          >
            <MessageSquare size={14} />
            <span>Let's Connect</span>
          </a>
        </div>

        {/* Mobile Menu Actions Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors duration-200"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Sidebar/Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-[#161b22] border-b border-[#21262d] py-6 px-6 shadow-xl flex flex-col gap-4 md:hidden z-40"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 text-base font-medium text-gray-200 hover:text-cyan-400 hover:bg-[#21262d] rounded-lg transition-colors duration-150"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <hr className="border-[#21262d] my-1" />
            <div className="flex items-center justify-between px-3">
              <div className="flex gap-4">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-300 hover:text-white rounded-lg transition-colors duration-150"
                >
                  <Github size={20} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-300 hover:text-[#0a66c2] rounded-lg transition-colors duration-150"
                >
                  <Linkedin size={20} />
                </a>
              </div>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-semibold rounded-lg flex items-center transition-all duration-300 shadow-md"
              >
                <MessageSquare size={14} />
                <span>Contact Card</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
