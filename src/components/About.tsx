import { PERSONAL_INFO, EDUCATION_DATA } from "../data";
import { User, GraduationCap, Calendar, Mail, Phone, MapPin, Award } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const infoItems = [
    { icon: <Mail className="text-cyan-400" size={16} />, label: "Email Address", val: PERSONAL_INFO.email, link: `mailto:${PERSONAL_INFO.email}` },
    { icon: <Mail className="text-teal-400" size={16} />, label: "Secondary Email", val: PERSONAL_INFO.altEmail, link: `mailto:${PERSONAL_INFO.altEmail}` },
    { icon: <Phone className="text-indigo-400" size={16} />, label: "Contact Phone", val: PERSONAL_INFO.phone, link: `tel:${PERSONAL_INFO.phone}` },
    { icon: <MapPin className="text-red-400" size={16} />, label: "Location", val: PERSONAL_INFO.location },
    { icon: <Calendar className="text-pink-400" size={16} />, label: "Birthday", val: PERSONAL_INFO.dob },
  ];

  return (
    <section id="about" className="py-24 bg-[#0d1117] border-y border-[#21262d]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-3 tracking-widest uppercase">
            <User size={14} />
            <span>01 // About & Academic Info</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Personal Profile
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Bio & Details */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="prose prose-invert max-w-none">
              <h3 className="font-display font-semibold text-lg text-white mb-2">Professional Summary</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                As a focused Artificial Intelligence engineer candidate, I dedicate my research to solving modern computing issues. Through extensive coursework at <strong>Pragati Engineering College</strong>, I've bridged core mathematical statistics and ML architectures with hands-on full-stack development skills.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mt-4">
                My goals encompass building reliable, real-world analytical software products, refining generative engineering outputs, and leading development teams in high-speed, collaborative environments.
              </p>
            </div>

            {/* Quick specifications grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {infoItems.map((item, id) => (
                <div
                  key={id}
                  className="p-4 bg-[#161b22] border border-[#21262d] rounded-xl flex items-start gap-3 hover:border-gray-700 transition-colors"
                >
                  <div className="p-2 bg-[#0d1117] rounded-lg shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wide">{item.label}</span>
                    {item.link ? (
                      <a href={item.link} className="text-xs sm:text-xs text-white hover:text-cyan-400 transition-colors truncate font-medium mt-0.5">
                        {item.val}
                      </a>
                    ) : (
                      <span className="text-xs text-white font-medium mt-0.5 break-words">
                        {item.val}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education timeline */}
          <div className="lg:col-span-5">
            <div className="p-6 bg-[#161b22] border border-[#30363d] rounded-2xl relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-gradient-to-tr from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 rounded-xl text-cyan-400">
                  <GraduationCap size={20} />
                </div>
                <h3 className="font-display font-semibold text-lg text-white">Education History</h3>
              </div>

              {EDUCATION_DATA.map((edu, id) => (
                <div key={id} className="flex flex-col gap-4 relative">
                  {/* Timeline pointer */}
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                      <span className="text-xs font-mono text-cyan-400 font-bold bg-cyan-950/40 border border-cyan-900/50 px-2 py-0.5 rounded">
                        {edu.duration}
                      </span>
                      <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                        <MapPin size={12} className="text-gray-500" />
                        {edu.location}
                      </span>
                    </div>
                    
                    <h4 className="font-display font-bold text-white text-base">
                      {edu.degree}
                    </h4>
                    
                    <span className="text-sm text-gray-300 font-medium mt-1">
                      {edu.institution}
                    </span>
                    
                    <div className="inline-flex mt-2 items-center gap-1.5 self-start text-xs font-bold text-emerald-400 bg-emerald-950/20 border border-emerald-900/40 px-2 py-1 rounded-md font-mono">
                      <Award size={13} />
                      <span>Result: {edu.cgpa}</span>
                    </div>
                  </div>

                  <hr className="border-[#21262d] my-1" />

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-mono uppercase text-gray-500 tracking-wider">Key Details & Context</span>
                    <ul className="flex flex-col gap-2">
                      {edu.details.map((detail, key) => (
                        <li key={key} className="text-xs text-gray-400 leading-relaxed list-disc list-inside">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
