import { useState } from "react";
import { INTERNSHIP_DATA } from "../data";
import { Calendar, CheckCircle2, ChevronRight, Briefcase, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Internships() {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? -1 : index);
  };

  return (
    <section id="internships" className="py-24 bg-[#0d1117]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-3 tracking-widest uppercase">
            <Briefcase size={14} />
            <span>03 // Virtual Internships</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Work Experience Timeline
          </h2>
          <p className="text-gray-400 text-sm mt-3 max-w-2xl leading-relaxed">
            Consistently challenging myself with accredited virtual training schemes to integrate corporate industry workflows, technical compliance guidelines, and code deployment benchmarks.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="relative border-l border-[#21262d] ml-4 md:ml-6 flex flex-col gap-8">
          {INTERNSHIP_DATA.map((intern, index) => {
            const isExpanded = expandedIndex === index;
            
            // Generate visual badges based on date or topic
            let phaseLabel = "Core Training";
            let phaseColor = "text-gray-400 bg-gray-900 border-gray-800";
            if (index === 0) {
              phaseLabel = "Strategic AI Track";
              phaseColor = "text-cyan-400 bg-cyan-950/40 border-cyan-900/50";
            } else if (index === 1) {
              phaseLabel = "Generative Research";
              phaseColor = "text-indigo-400 bg-indigo-950/40 border-indigo-900/50";
            } else if (index === 2) {
              phaseLabel = "Cybersecurity Practice";
              phaseColor = "text-red-400 bg-red-950/40 border-red-900/50";
            } else if (index === 3) {
              phaseLabel = "Mobile Frameworks";
              phaseColor = "text-emerald-400 bg-emerald-950/40 border-emerald-900/55";
            }

            return (
              <div key={index} className="relative pl-8 md:pl-10 group">
                
                {/* Timeline node circle */}
                <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 transition-transform duration-300 group-hover:scale-125 ${
                  isExpanded 
                    ? "bg-cyan-400 border-cyan-400 shadow-md shadow-cyan-400/20" 
                    : "bg-[#0d1117] border-[#30363d] group-hover:border-cyan-400"
                }`} />

                {/* Main Card Container */}
                <div 
                  className={`border rounded-2xl transition-all duration-300 text-left overflow-hidden cursor-pointer ${
                    isExpanded 
                      ? "bg-[#161b22] border-[#30363d] shadow-lg" 
                      : "bg-[#161b22]/50 border-[#21262d] hover:bg-[#161b22] hover:border-gray-700"
                  }`}
                  onClick={() => toggleExpand(index)}
                >
                  {/* Card Header (Visible Summary) */}
                  <div className="p-5 md:p-6 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center flex-wrap gap-2.5">
                        <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 border rounded-md ${phaseColor}`}>
                          {phaseLabel}
                        </span>
                        <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                          <Calendar size={13} className="text-gray-500" />
                          {intern.duration}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-white text-base md:text-lg group-hover:text-cyan-400 transition-colors duration-200">
                        {intern.title}
                      </h3>
                    </div>

                    {/* Toggle Arrow */}
                    <div className="p-1.5 bg-[#0d1117] rounded-lg border border-[#21262d] text-gray-400 shrink-0">
                      {isExpanded ? <Minus size={15} /> : <Plus size={15} />}
                    </div>
                  </div>

                  {/* Expandable highlights block */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-[#21262d] bg-[#0d1117]/40"
                      >
                        <div className="p-5 md:p-6 flex flex-col gap-5">
                          
                          {/* Core takeaways list */}
                          <div className="flex flex-col gap-3">
                            <span className="text-xs uppercase font-mono text-gray-500 tracking-wider">Key Roles & Practiced Workflows</span>
                            <div className="grid grid-cols-1 md:grid-cols-1 gap-2.5">
                              {intern.highlights.map((highlight, hIndex) => (
                                <div key={hIndex} className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed">
                                  <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                                  <span>{highlight}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Skills Gained list */}
                          <div className="flex flex-col gap-2.5">
                            <span className="text-xs uppercase font-mono text-gray-500 tracking-wider">Engineered Skills</span>
                            <div className="flex flex-wrap gap-1.5">
                              {intern.skillsGained.map((skillG, sgIndex) => (
                                <span 
                                  key={sgIndex} 
                                  className="px-2.5 py-1 bg-[#161b22] border border-[#21262d] rounded-lg text-[10px] text-cyan-300 font-mono"
                                >
                                  {skillG}
                                </span>
                              ))}
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
