import { useState } from "react";
import { CERTIFICATIONS, ACHIEVEMENTS } from "../data";
import { Award, Flame, UserCheck, Check, Sparkles, BookOpen, Star, FileBadge } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CertificationsAndAchievements() {
  const [activeTab, setActiveTab] = useState<"all" | "internship" | "participation">("all");

  const filteredCertifications = activeTab === "all"
    ? CERTIFICATIONS
    : CERTIFICATIONS.filter((cert) => cert.type === activeTab);

  // Map achievement icon classes
  const getAchievementIcon = (iconName: string) => {
    switch (iconName) {
      case "Flame":
        return <Flame size={20} className="text-orange-400" />;
      case "ShieldAlert":
        return <UserCheck size={20} className="text-blue-400" />;
      case "Award":
      default:
        return <Award size={20} className="text-yellow-400" />;
    }
  };

  return (
    <section id="achievements" className="py-24 bg-[#0d1117] border-y border-[#21262d]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Achievements (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-3 tracking-widest uppercase">
                <Star size={14} />
                <span>05 // Milestones</span>
              </div>
              <h2 className="font-display font-bold text-3xl text-white tracking-tight">
                Achievements & Leadership
              </h2>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                Demonstrated accountability as class leader, continuous individual progress on algorithms streams, and support inside joint study circles.
              </p>
            </div>

            {/* Achievements stack */}
            <div className="flex flex-col gap-4">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className="p-5 bg-[#161b22] border border-[#21262d] rounded-2xl flex gap-4 hover:border-[#30363d] transition-all"
                >
                  <div className="p-2.5 bg-[#0d1117] border border-[#21262d] rounded-xl self-start shrink-0">
                    {getAchievementIcon(ach.iconName)}
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-display font-bold text-white text-sm">
                        {ach.title}
                      </h4>
                      <span className="text-[9px] font-mono font-semibold px-2 py-0.5 bg-[#0d1117] border border-[#21262d] rounded-full text-indigo-400">
                        {ach.category}
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-3 tracking-widest uppercase">
                  <FileBadge size={14} />
                  <span>06 // Credentials</span>
                </div>
                <h2 className="font-display font-bold text-3xl text-white tracking-tight">
                  Certifications
                </h2>
              </div>

              {/* Toggles */}
              <div className="flex gap-1 bg-[#161b22] p-1 border border-[#21262d] rounded-lg self-start">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`px-3 py-1 rounded text-[11px] font-mono uppercase transition-all ${
                    activeTab === "all"
                      ? "bg-[#21262d] text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveTab("internship")}
                  className={`px-3 py-1 rounded text-[11px] font-mono uppercase transition-all ${
                    activeTab === "internship"
                      ? "bg-[#21262d] text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Internships
                </button>
                <button
                  onClick={() => setActiveTab("participation")}
                  className={`px-3 py-1 rounded text-[11px] font-mono uppercase transition-all ${
                    activeTab === "participation"
                      ? "bg-[#21262d] text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Participate
                </button>
              </div>
            </div>

            {/* Certifications grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[480px] overflow-y-auto pr-2 relative">
              <AnimatePresence mode="popLayout">
                {filteredCertifications.map((cert, index) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    key={cert.name}
                    className="p-4 bg-[#161b22]/70 border border-[#21262d] rounded-xl flex items-center justify-between hover:border-cyan-500/20 hover:bg-cyan-500/[0.01] transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0 pr-4">
                      <div className="p-1.5 bg-[#0d1117] border border-[#21262d] text-cyan-400 rounded-lg shrink-0">
                        <Check size={14} />
                      </div>
                      <span className="text-xs text-gray-200 font-medium truncate">
                        {cert.name}
                      </span>
                    </div>

                    <span className={`text-[9px] font-mono uppercase shrink-0 px-2 py-0.5 border rounded ${
                      cert.type === "internship"
                        ? "text-cyan-400 bg-cyan-950/20 border-cyan-900/30"
                        : "text-indigo-400 bg-indigo-950/20 border-indigo-900/30"
                    }`}>
                      {cert.type === "internship" ? "Intern" : "Seminars"}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {/* Visual bottom banner */}
            <div className="p-4 bg-gradient-to-r from-cyan-500/5 to-indigo-500/5 border border-cyan-500/10 rounded-2xl flex items-center gap-3.5">
              <Sparkles className="text-cyan-400 shrink-0 animate-pulse" size={18} />
              <span className="text-xs text-gray-400 font-sans leading-relaxed">
                Credential authentication logs and original virtual completion documents can be presented in full compliance upon interview requests.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
