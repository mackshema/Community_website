"use client";

import React, { useState } from "react";
import {
    BookOpen,
    Map,
    Video,
    FileText,
    Search,
    Clock,
    Download,
    Play,
    ArrowRight,
    ChevronRight,
    Brain,
    Shield,
    Zap,
    Globe,
    Star,
    Bookmark,
    ExternalLink,
    MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ROADMAPS = [
    {
        title: "AI Researcher Path",
        description: "Master the foundations of neural networks to advanced LLM fine-tuning.",
        steps: 12,
        duration: "6 Months",
        difficulty: "Advanced",
        category: "AI",
        color: "from-blue-500 to-cyan-500"
    },
    {
        title: "Security Architect Path",
        description: "From penetration testing basics to designing resilient zero-trust architectures.",
        steps: 15,
        duration: "8 Months",
        difficulty: "Expert",
        category: "Cyber",
        color: "from-purple-500 to-pink-500"
    }
];

const RESOURCES = [
    {
        title: "Advanced Prompt Injection Defense",
        type: "PDF",
        author: "CyberMage",
        likes: 45,
        category: "Cyber",
        time: "2h ago"
    },
    {
        title: "Vector DB Optimization Guide",
        type: "Document",
        author: "NeuralNinja",
        likes: 32,
        category: "AI",
        time: "5h ago"
    },
    {
        title: "Quantum Cryptography Intro",
        type: "Link",
        author: "Astra_Dev",
        likes: 28,
        category: "Both",
        time: "1d ago"
    }
];

const SESSIONS = [
    {
        title: "SecureAI 2026: Kickoff Keynote",
        duration: "45:20",
        views: "1.2k",
        thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80"
    },
    {
        title: "Adversarial Machine Learning 101",
        duration: "1:12:05",
        views: "850",
        thumbnail: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=400&q=80"
    }
];

export default function LearningHub() {
    const [activeTab, setActiveTab] = useState("Roadmaps");

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-outfit font-black mb-2 flex items-center gap-3">
                        <BookOpen className="text-cyber-light" />
                        Learning <span className="neon-text">Hub</span>
                    </h1>
                    <p className="text-white/50 text-sm italic">Access the community's consolidated intelligence and evolution paths.</p>
                </div>

                <div className="flex gap-4">
                    <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10">
                        {["Roadmaps", "Library", "Sessions", "Notes"].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all relative ${activeTab === tab ? "text-white" : "text-white/40 hover:text-white/70"}`}
                            >
                                {activeTab === tab && (
                                    <motion.div
                                        layoutId="activeLearningTab"
                                        className="absolute inset-0 bg-white/10 rounded-xl"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{tab}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === "Roadmaps" && (
                    <motion.div
                        key="roadmaps"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        {ROADMAPS.map((roadmap, i) => (
                            <div key={i} className="glass-card p-10 group hover:border-cyber-light/30 transition-all relative overflow-hidden">
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${roadmap.color} opacity-5 blur-3xl group-hover:opacity-20 transition-opacity`} />

                                <div className="flex items-center gap-3 mb-6">
                                    <span className={`px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest ${roadmap.category === 'AI' ? 'text-blue-400' : 'text-purple-400'}`}>
                                        {roadmap.category} Hub
                                    </span>
                                    <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest flex items-center gap-1">
                                        <Clock size={12} /> {roadmap.duration}
                                    </span>
                                </div>

                                <h3 className="text-3xl font-black font-outfit mb-4 group-hover:text-cyber-light transition-colors">{roadmap.title}</h3>
                                <p className="text-white/40 mb-8 leading-relaxed italic">"{roadmap.description}"</p>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-white/30 font-bold uppercase tracking-widest">Evolution Progress</span>
                                        <span className="text-cyber-light font-black">0 / {roadmap.steps} Nodes</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full w-0 bg-cyber-light shadow-[0_0_10px_rgba(0,168,255,0.5)] transition-all duration-1000" />
                                    </div>
                                </div>

                                <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-3 font-black uppercase tracking-widest text-xs hover:bg-white/10 hover:border-cyber-light/30 transition-all group/btn">
                                    <span>Initialize Sequence</span>
                                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        ))}
                    </motion.div>
                )}

                {activeTab === "Library" && (
                    <motion.div
                        key="library"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-6"
                    >
                        <div className="relative mb-8">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={20} />
                            <input
                                type="text"
                                placeholder="Query community archive for papers, tools, or notes..."
                                className="w-full bg-white/5 border border-white/10 rounded-3xl py-5 pl-16 pr-6 text-white focus:outline-none focus:border-cyber-light/50 transition-all"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {RESOURCES.map((res, i) => (
                                <div key={i} className="glass-card p-6 flex items-center justify-between group hover:bg-white/10 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-cyber-light transition-colors">
                                            {res.type === 'PDF' ? <FileText size={24} /> : res.type === 'Link' ? <ExternalLink size={24} /> : <Zap size={24} />}
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold group-hover:text-white transition-colors">{res.title}</div>
                                            <div className="text-[10px] text-white/30 font-bold uppercase tracking-widest mt-0.5">{res.author} • {res.time}</div>
                                        </div>
                                    </div>
                                    <button className="p-2 text-white/10 hover:text-cyber-light transition-colors">
                                        <Download size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {activeTab === "Sessions" && (
                    <motion.div
                        key="sessions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                        {SESSIONS.map((session, i) => (
                            <div key={i} className="glass-card overflow-hidden group border-white/5 hover:border-neon-purple/30 transition-all">
                                <div className="h-64 relative">
                                    <img src={session.thumbnail} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="Session" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <button className="w-16 h-16 rounded-full bg-neon-purple/80 backdrop-blur-md flex items-center justify-center text-white shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                                            <Play size={32} fill="currentColor" className="ml-1" />
                                        </button>
                                    </div>
                                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-background-dark/80 backdrop-blur-md rounded-lg text-[10px] font-black border border-white/10">
                                        {session.duration}
                                    </div>
                                </div>
                                <div className="p-6 flex justify-between items-center">
                                    <div>
                                        <h4 className="font-bold text-lg group-hover:text-neon-purple transition-colors">{session.title}</h4>
                                        <p className="text-[10px] text-white/30 uppercase font-black tracking-widest mt-1">{session.views} Sentinels Watched</p>
                                    </div>
                                    <button className="p-2 text-white/20 hover:text-white transition-colors">
                                        <Bookmark size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}

                {activeTab === "Notes" && (
                    <motion.div
                        key="notes"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex flex-col items-center justify-center h-64 glass-card border-dashed border-white/10 opacity-50"
                    >
                        <MessageSquare size={48} className="text-white/20 mb-4" />
                        <p className="text-white/40 font-bold uppercase tracking-widest text-xs text-center">Community intelligence repository is being synchronized.<br />Expected uptime: Phase 2.</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
