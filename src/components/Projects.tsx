import { useState } from "react";
import { PROJECT_DATA } from "../data";
import { Project } from "../types";
import { Code2, ExternalLink, ArrowUpRight, FolderGit2, Calendar, FileJson, X, ChevronRight, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", "AI & Optimization", "Web Apps"];

  const filteredProjects = activeCategory === "All"
    ? PROJECT_DATA
    : PROJECT_DATA.filter((proj) => proj.type === activeCategory);

  return (
    <section id="projects" className="py-24 bg-[#121620]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-3 tracking-widest uppercase">
              <FolderGit2 size={14} />
              <span>04 // Technical Projects</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Featured Creations
            </h2>
            <p className="text-gray-400 text-sm mt-2 max-w-lg">
              Explore my list of functional applications, range-finding algorithms, and interactive software layers.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap gap-2 bg-[#161b22] p-1.5 border border-[#21262d] rounded-xl self-start">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium font-sans transition-all duration-150 ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 text-cyan-300 shadow-sm"
                    : "text-gray-400 hover:text-white hover:bg-gray-800 border border-transparent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 flex flex-col justify-between hover:border-[#30363d] hover:shadow-xl transition-all duration-200 group relative"
              >
                <div>
                  {/* Visual Category Label */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase bg-[#0d1117] border border-cyan-500/20 px-2.5 py-1 rounded-md">
                      {project.type}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      ACTIVE_BUILD
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-white text-lg group-hover:text-cyan-400 transition-colors mb-2 tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-xs leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="mt-auto">
                  {/* Tech stack badging */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-[#0d1117] border border-[#21262d] rounded-md text-[9px] text-gray-400 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Actions Area */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] hover:border-cyan-500/30 text-gray-200 hover:text-white font-medium text-xs rounded-xl flex items-center justify-center gap-2 transition-all"
                  >
                    <span>View Specifications</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic Project Details Modal Drawer Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
              {/* Overlay background */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />

              {/* Modal Card Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#161b22] border border-[#30363d] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 text-left flex flex-col max-h-[85vh]"
              >
                {/* Hero design heading in Modal */}
                <div className="p-6 border-b border-[#21262d] bg-[#0d1117] flex justify-between items-start gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] font-mono text-cyan-400 uppercase bg-cyan-950/40 border border-cyan-900/50 px-2 py-0.5 rounded">
                        {selectedProject.type}
                      </span>
                      <span className="text-[10px] uppercase font-mono text-gray-500">
                        {selectedProject.role}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-white text-xl sm:text-2xl leading-tight">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-1.5 bg-[#161b22]/80 hover:bg-[#21262d] border border-[#30363d] rounded-lg text-gray-400 hover:text-white transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Body Content */}
                <div className="p-6 overflow-y-auto flex flex-col gap-6">
                  {/* Detailed summary */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">Project Overview</span>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Core Features list */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">Key Functional Modules</span>
                    <ul className="flex flex-col gap-2">
                      {selectedProject.features.map((feat, index) => (
                        <li key={index} className="text-xs text-gray-300 leading-relaxed list-disc list-inside">
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Programmatic details / Tech specs */}
                  <div className="flex flex-col gap-3">
                    <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">Configured Stack & Libraries</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-[#0d1117] border border-[#21262d] rounded-xl text-xs text-cyan-300 font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="p-4 border-t border-[#21262d] bg-[#0d1117] flex justify-end gap-3">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-gray-300 hover:text-white font-medium text-xs rounded-xl transition-colors"
                  >
                    Close Specs
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white font-medium text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-md"
                  >
                    <span>Request Demo Insights</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
