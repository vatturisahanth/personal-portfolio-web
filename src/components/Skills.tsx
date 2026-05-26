import React, { useState, ReactNode } from "react";
import { SKILL_CATEGORIES } from "../data";
import { Sliders, Code2, Brain, Wrench, Globe, Flame } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const iconsMap: Record<string, ReactNode> = {
    Code2: <Code2 className="text-cyan-400" size={18} />,
    Brain: <Brain className="text-indigo-400" size={18} />,
    Wrench: <Wrench className="text-yellow-400" size={18} />,
    Globe: <Globe className="text-emerald-400" size={18} />,
  };

  const categories = ["All", ...SKILL_CATEGORIES.map((cat) => cat.category)];

  const filteredCategories = selectedCategory === "All" 
    ? SKILL_CATEGORIES 
    : SKILL_CATEGORIES.filter((cat) => cat.category === selectedCategory);

  return (
    <section id="skills" className="py-24 bg-[#121620]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-3 tracking-widest uppercase">
              <Sliders size={14} />
              <span>02 // Knowledge Stack</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Technical Skillsets
            </h2>
          </div>

          {/* Filter Pill Tabs */}
          <div className="flex flex-wrap gap-2 bg-[#161b22] p-1.5 border border-[#21262d] rounded-xl self-start">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium font-sans transition-all duration-150 ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 text-cyan-300 shadow-sm"
                    : "text-gray-400 hover:text-white hover:bg-gray-800 border border-transparent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={cat.category}
                className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 shadow-md hover:border-[#30363d] transition-all duration-200"
              >
                {/* Header block */}
                <div className="flex items-center gap-3 mb-5 border-b border-[#21262d] pb-4">
                  <div className="p-2 bg-[#0d1117] rounded-lg">
                    {iconsMap[cat.icon] || <Code2 size={18} />}
                  </div>
                  <h3 className="font-display font-semibold text-base text-white tracking-tight">
                    {cat.category}
                  </h3>
                </div>

                {/* Individual list pills */}
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="px-3.5 py-2 bg-[#0d1117] border border-[#21262d] hover:border-cyan-500/40 hover:bg-cyan-500/5 rounded-xl flex items-center justify-between text-xs text-gray-300 font-mono transition-all duration-200 group w-[47%] md:w-full lg:w-[48%] grow"
                    >
                      <span className="truncate leading-none">{skill}</span>
                      <motion.div
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <Flame size={12} className="text-orange-400 shrink-0 select-none ml-1" />
                      </motion.div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Interactive Prompting Tip */}
        <div className="mt-8 p-4 bg-[#161b22]/40 border border-[#21262d] rounded-xl flex items-center gap-3 text-xs text-gray-400">
          <span className="p-1.5 bg-yellow-400/10 border border-yellow-400/20 text-yellow-500 rounded font-mono font-bold uppercase shrink-0">Tip</span>
          <p className="font-sans leading-relaxed">
            Interested in practical applications of these toolsets? Launch the console engine in the header area or scroll to Projects below to see how I combine Machine Learning, Prompt Design, and modern React interfaces.
          </p>
        </div>

      </div>
    </section>
  );
}
