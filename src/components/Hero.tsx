import React, { useState, FormEvent } from "react";
import { PERSONAL_INFO } from "../data";
import { ArrowRight, Code2, Brain, Sparkles, Terminal, FileText, Download } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const [promptInput, setPromptInput] = useState("");
  const [aiOutput, setAiOutput] = useState("Type a query above to ask Sahanth's AI Agent! Try 'projects', 'skills' or 'interests'.");
  const [isTyping, setIsTyping] = useState(false);

  const handlePromptSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;

    setIsTyping(true);
    setAiOutput("Searching knowledge base...");

    const query = promptInput.toLowerCase();
    setTimeout(() => {
      setIsTyping(false);
      if (query.includes("skill") || query.includes("tech") || query.includes("language")) {
        setAiOutput(
          "Sahanth is highly proficient in Python, SQL, C, and Java. Core expertise: Machine Learning, NLP, Generative AI (Gemini/Claude APIs), and front-end development with React.js & Tailwind CSS."
        );
      } else if (query.includes("project") || query.includes("work") || query.includes("portfolio")) {
        setAiOutput(
          "Key projects: 1. Smart Route Optimizer (weighted graph traffic solver), 2. AI Budget Assistant (Gemini API manager), 3. Interactive Web & Kanban managers. Explore details below!"
        );
      } else if (query.includes("education") || query.includes("college") || query.includes("cgpa")) {
        setAiOutput(
          "Currently pursuing B.Tech CSE (Artificial Intelligence) at Pragati Engineering College, expected graduation in May 2028. Maintained an excellent 8.7 CGPA (2nd year candidate)."
        );
      } else if (query.includes("intern") || query.includes("experience")) {
        setAiOutput(
          "Completed four virtual internships: 1. Machine Learning & Data Science (04/2026), 2. Generative AI (01/2026), 3. Ethical Hacking (10/2025), and 4. Android Development (07/2025)."
        );
      } else if (query.includes("contact") || query.includes("email") || query.includes("phone")) {
        setAiOutput(
          `Reach out directly: ${PERSONAL_INFO.email} or call ${PERSONAL_INFO.phone}. Sahanth is based in Kajuluru, Kakinada District, AP.`
        );
      } else {
        setAiOutput(
          `Sahanth says: "Thanks for expressing interest in my portfolio! I'm an AI developer aiming to build intelligent, scalable solutions. Ask me about custom 'skills', 'projects', 'education', or select one of the core tabs to look around!"`
        );
      }
    }, 850);
  };

  const setPresetPrompt = (preset: string) => {
    setPromptInput(preset);
  };

  return (
    <section id="home" className="min-h-screen pt-28 pb-16 flex items-center relative overflow-hidden bg-gradient-to-b from-[#0d1117] via-[#0d1117] to-[#121620]">
      {/* Absolute futuristic decorative background patterns */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/5 right-1/10 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
      
      {/* Abstract dynamic lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at center, #ffffff 1.5px, transparent 1.5px)", backgroundSize: "32px 32px" }} />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Introductions */}
        <div id="hero-tagline" className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs font-mono mb-6"
          >
            <Sparkles size={14} />
            <span>AI Student & Developer Portfolio</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-4"
          >
            Hello, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-indigo-400">
              Vatturi Sahanth
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-sans font-medium text-lg sm:text-xl text-gray-300 mb-6"
          >
            Specializing in Artificial Intelligence & Machine Learning
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-400 text-base leading-relaxed mb-8 max-w-xl"
          >
            {PERSONAL_INFO.summary}
          </motion.p>

          {/* Quick Stats Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 py-4 px-6 bg-[#161b22]/60 border border-[#21262d] rounded-2xl mb-8 w-full max-w-lg shadow-sm"
          >
            <div className="flex flex-col">
              <span className="font-display font-bold text-cyan-400 text-xl sm:text-2xl">8.7</span>
              <span className="text-xs text-gray-400 font-mono mt-1">B.Tech CGPA</span>
            </div>
            <div className="flex flex-col border-x border-[#21262d] px-4">
              <span className="font-display font-bold text-indigo-400 text-xl sm:text-2xl">4</span>
              <span className="text-xs text-gray-400 font-mono mt-1">AI/ML Internships</span>
            </div>
            <div className="flex flex-col pl-2">
              <span className="font-display font-bold text-teal-400 text-xl sm:text-2xl">6+</span>
              <span className="text-xs text-gray-400 font-mono mt-1">Built Projects</span>
            </div>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white font-medium text-sm rounded-xl flex items-center gap-2 shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 hover:scale-[1.02]"
            >
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] text-gray-200 hover:text-white font-medium text-sm rounded-xl flex items-center gap-2 transition-all duration-200"
            >
              <span>Get in Touch</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: AI Prompt Playground */}
        <div id="ai-playground" className="lg:col-span-5 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full bg-[#161b22] border border-[#30363d] rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Window header */}
            <div className="bg-[#0d1117] px-4 py-3 border-b border-[#21262d] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-cyan-400" />
                <span className="text-[11px] font-mono font-medium text-gray-400 tracking-wider">sahanth_core_agent.sh</span>
              </div>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
              </div>
            </div>

            {/* Prompt form */}
            <div className="p-5 flex flex-col gap-4">
              <div className="text-xs text-gray-400 leading-relaxed font-sans">
                Type a custom command, or click one of the quick inquiry tags below to query <span className="text-cyan-300 font-medium">Sahanth's resume intelligence</span> module.
              </div>

              <form onSubmit={handlePromptSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask about skills, internships, experience, etc..."
                  className="flex-1 bg-[#0d1117] text-white border border-[#30363d] rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500 font-sans"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="px-4 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 disabled:opacity-50 text-white font-mono text-xs rounded-xl flex items-center justify-center transition-colors shadow-md font-bold shrink-0"
                >
                  RUN
                </button>
              </form>

              {/* Suggestions */}
              <div className="flex flex-wrap gap-1.5">
                {["/skills", "/projects", "/internship", "/education"].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => setPresetPrompt(cmd.substring(1))}
                    className="px-2.5 py-1 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] rounded-md text-[10px] text-gray-300 font-mono transition-colors"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              <hr className="border-[#21262d] my-1" />

              {/* AI response panel */}
              <div className="bg-[#0d1117] rounded-xl p-4 border border-[#21262d] min-h-[120px] flex flex-col justify-between">
                <div className="text-xs font-mono text-cyan-300 leading-relaxed mb-4">
                  {isTyping ? (
                    <motion.span
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      ▋ Think process executing...
                    </motion.span>
                  ) : (
                    <span>{aiOutput}</span>
                  )}
                </div>
                <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono mt-2">
                  <span>SYSTEM_CODE: 200_OK</span>
                  <span>TIME: {new Date().toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
