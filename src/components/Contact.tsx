import React, { useState, useEffect, FormEvent } from "react";
import { PERSONAL_INFO } from "../data";
import { Send, CheckCircle2, User, Mail, MessageSquare, Linkedin, Github, Trophy, BookOpen, AlertCircle, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Comment {
  id: string;
  name: string;
  email: string;
  topic: string;
  text: string;
  date: string;
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "Collaboration",
    message: ""
  });

  const [inbox, setInbox] = useState<Comment[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load existing cache on render
  useEffect(() => {
    const cached = localStorage.getItem("sahanth_portfolio_inbox");
    if (cached) {
      try {
        setInbox(JSON.parse(cached));
      } catch (e) {
        console.error("Failed to load memoized portfolio messages", e);
      }
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    const newMessage: Comment = {
      id: Math.random().toString(36).substring(2, 9),
      name: formData.name,
      email: formData.email,
      topic: formData.topic,
      text: formData.message,
      date: new Date().toLocaleString()
    };

    const updatedInbox = [newMessage, ...inbox];
    setInbox(updatedInbox);
    localStorage.setItem("sahanth_portfolio_inbox", JSON.stringify(updatedInbox));

    // Reset local inputs
    setFormData({
      name: "",
      email: "",
      topic: "Collaboration",
      message: ""
    });

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
  };

  const handleClearInbox = () => {
    setInbox([]);
    localStorage.removeItem("sahanth_portfolio_inbox");
  };

  const socialLinks = [
    { icon: <Linkedin size={18} />, label: "LinkedIn", link: PERSONAL_INFO.linkedin, color: "hover:text-[#0a66c2]" },
    { icon: <Github size={18} />, label: "GitHub", link: PERSONAL_INFO.github, color: "hover:text-white" },
    { icon: <Trophy size={18} />, label: "LeetCode", link: PERSONAL_INFO.leetcode, color: "hover:text-[#ffa116]" },
    { icon: <BookOpen size={18} />, label: "CodeChef", link: PERSONAL_INFO.codechef, color: "hover:text-[#bd9a5f]" },
    { icon: <Trophy size={18} />, label: "HackerRank", link: PERSONAL_INFO.hackerrank, color: "hover:text-[#2ec866]" },
  ];

  return (
    <section id="contact" className="py-24 bg-[#121620] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-3 tracking-widest uppercase">
            <MessageSquare size={14} />
            <span>07 // Connect Hub</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Initiate Contact
          </h2>
          <p className="text-gray-400 text-sm mt-3 max-w-xl leading-relaxed">
            Have an open vacancy, virtual internship position, hackathon prospect, or freelance development project? Leave a message below!
          </p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Side (7 cols) */}
          <div className="lg:col-span-7 bg-[#161b22] border border-[#21262d] rounded-2xl p-6 sm:p-8 relative">
            <h3 className="font-display font-semibold text-white text-lg mb-6 flex items-center gap-2">
              <Send size={16} className="text-cyan-400" />
              <span>Interactive Message Dispatch</span>
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Your Full Name</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3.5 top-3.5 text-gray-500" />
                    <input
                      required
                      type="text"
                      id="name"
                      placeholder="Jane Doe"
                      className="w-full bg-[#0d1117] text-white border border-[#30363d] focus:border-cyan-500 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-xs text-gray-300 font-sans"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Your Email address</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3.5 top-3.5 text-gray-500" />
                    <input
                      required
                      type="email"
                      id="email"
                      placeholder="jane@example.com"
                      className="w-full bg-[#0d1117] text-white border border-[#30363d] focus:border-cyan-500 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-xs text-gray-300 font-sans"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Topic Select */}
              <div className="flex flex-col gap-2">
                <label htmlFor="topic" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Inquiry Target</label>
                <select
                  id="topic"
                  className="w-full bg-[#0d1117] text-white border border-[#30363d] focus:border-cyan-500 focus:outline-none rounded-xl px-4 py-2.5 text-xs text-gray-300 font-sans cursor-pointer"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                >
                  <option value="Collaboration">Collaboration & Joint Project</option>
                  <option value="Virtual Internship">Virtual Internship Invite</option>
                  <option value="Mentorship">Mentorship Opportunities</option>
                  <option value="Feedback">Portfolio Feedback</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Your Message Content</label>
                <textarea
                  required
                  id="message"
                  rows={4}
                  placeholder="Describe your prompt or collaboration ideas here..."
                  className="w-full bg-[#0d1117] text-white border border-[#30363d] focus:border-cyan-500 focus:outline-none rounded-xl px-4 py-2.5 text-xs text-gray-300 font-sans leading-relaxed resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              {/* Success Notification Alert */}
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3.5 bg-emerald-950/40 border border-emerald-900/40 rounded-xl text-emerald-400 text-xs flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} />
                    <span>Message logged securely in sandbox local capacity! View it instantly in the adjacent workspace logs panel.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit button */}
              <button
                type="submit"
                className="py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white font-medium text-xs font-mono rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <span>SEND_MESSAGE_PROMPT</span>
                <Send size={12} />
              </button>

            </form>
          </div>

          {/* Inbox Cache Panel / Social networks (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Social Network badges */}
            <div className="p-6 bg-[#161b22]/50 border border-[#21262d] rounded-2xl">
              <h4 className="font-display font-semibold text-white text-sm mb-4">External Profiles & Networks</h4>
              <div className="flex flex-col gap-2.5">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-[#161b22] border border-[#21262d] rounded-xl flex items-center justify-between text-xs text-gray-300 font-sans transition-all hover:scale-[1.01] ${social.color}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 bg-[#0d1117] rounded-lg text-gray-400">
                        {social.icon}
                      </div>
                      <span className="font-medium">{social.label}</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">connect.sh //</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Simulated Workspace logs inbox */}
            <div className="p-6 bg-[#161b22] border border-[#30363d] rounded-2xl flex flex-col max-h-[300px]">
              <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-[#21262d]">
                <div className="flex items-center gap-2">
                  <Eye size={14} className="text-indigo-400" />
                  <h4 className="font-display font-bold text-white text-sm">Sandbox Inbox Console</h4>
                </div>
                {inbox.length > 0 && (
                  <button
                    onClick={handleClearInbox}
                    className="text-[10px] font-mono hover:text-red-400 text-gray-500 transition-colors"
                  >
                    [CLEAR_LOGS]
                  </button>
                )}
              </div>

              {/* Message feed list */}
              <div className="overflow-y-auto flex-1 flex flex-col gap-3 pr-1.5 max-h-[180px]">
                {inbox.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-6 text-center text-gray-500 gap-2">
                    <AlertCircle size={16} />
                    <span className="text-[10px] font-mono">No cached local logs. Send a simulation!</span>
                  </div>
                ) : (
                  inbox.map((msg) => (
                    <div
                      key={msg.id}
                      className="p-3 bg-[#0d1117] border border-[#21262d] rounded-xl flex flex-col gap-1.5 select-none text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-cyan-300 truncate">{msg.name}</span>
                        <span className="text-[8px] font-mono text-indigo-400 px-1.5 py-0.5 bg-[#161b22] border border-[#21262d] rounded uppercase">
                          {msg.topic}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 leading-relaxed break-words font-mono line-clamp-2">
                        {msg.text}
                      </p>
                      <span className="text-[8px] text-gray-600 font-mono self-end">
                        {msg.date}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>

        {/* Global Footer info */}
        <div className="mt-20 pt-8 border-t border-[#21262d] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-[10px] text-gray-500">
            <span>© 2026</span>
            <span className="text-gray-600">•</span>
            <span>Vatturi Sahanth Portals</span>
          </div>
          <div className="text-[10px] font-mono text-gray-500 leading-none">
            ENGINE STATUS: <span className="text-emerald-500">COMPILED_STABLE</span>
          </div>
        </div>

      </div>
    </section>
  );
}
