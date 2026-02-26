"use client";

import React, { useState } from "react";
import {
    Terminal,
    Search,
    ExternalLink,
    Github,
    Star,
    Zap,
    Filter,
    Shield,
    Brain,
    Cpu,
    Database,
    Lock,
    MessageSquare,
    ArrowRight,
    Bookmark,
    Plus
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = ["All", "AI Agents", "Security", "Infrastructure", "Datasets"];

const TOOLS = [
    {
        name: "Sentience Engine",
        description: "Multi-agent orchestration framework for autonomous security researchers.",
        category: "AI Agents",
        stars: "12.4k",
        status: "Premium",
        tags: ["Orchestration", "Auto-GPT", "Security"],
        icon: <Brain size={24} className="text-cyber-light" />
    },
    {
        name: "GhostScan v4",
        description: "AI-powered vulnerability scanner that bypasses standard WAF detection using adversarial traffic patterns.",
        category: "Security",
        stars: "8.2k",
        status: "Open Source",
        tags: ["Pentesting", "WAF Bypass", "AI"],
        icon: <Shield size={24} className="text-neon-purple" />
    },
    {
        name: "VectorFlux DB",
        description: "Highly optimized vector database designed specifically for low-latency security log retrieval.",
        category: "Infrastructure",
        stars: "5.6k",
        status: "BETA",
        tags: ["Database", "Vector", "Logs"],
        icon: <Database size={24} className="text-cyan-400" />
    },
    {
        name: "Malcore Dataset",
        description: "A curated collection of over 2 million malware artifacts for training binary classification models.",
        category: "Datasets",
        stars: "3.1k",
        status: "Verified",
        tags: ["Malware", "Training", "Binary"],
        icon: <Cpu size={24} className="text-red-400" />
    }
];

export default function AIToolsPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-outfit font-black mb-2 flex items-center gap-3">
                        <Terminal className="text-cyber-light" />
                        AI <span className="neon-text">Arsenal</span>
                    </h1>
                    <p className="text-white/50 text-sm">A curated collection of industry-leading tools and resources for the elite engineer.</p>
                </div>

                <div className="flex gap-4">
                    <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10 overflow-x-auto whitespace-nowrap">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all relative ${activeCategory === cat ? "text-white" : "text-white/40 hover:text-white/70"}`}
                            >
                                {activeCategory === cat && (
                                    <motion.div
                                        layoutId="activeToolFilter"
                                        className="absolute inset-0 bg-white/10 rounded-xl"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{cat}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {TOOLS.filter(t => activeCategory === "All" || t.category === activeCategory).map((tool, i) => (
                    <motion.div
                        key={i}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-10 group hover:border-cyber-light/30 transition-all flex flex-col md:flex-row gap-8"
                    >
                        <div className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/10 transition-colors">
                            {tool.icon}
                        </div>

                        <div className="flex-1 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-2xl font-black font-outfit text-white group-hover:text-cyber-light transition-colors">{tool.name}</h3>
                                    <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[8px] font-black uppercase text-white/30 tracking-widest leading-none">
                                        {tool.status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1 text-yellow-500/50">
                                    <Star size={14} fill="currentColor" />
                                    <span className="text-[10px] font-black">{tool.stars}</span>
                                </div>
                            </div>

                            <p className="text-white/40 text-sm leading-relaxed italic">"{tool.description}"</p>

                            <div className="flex flex-wrap gap-2">
                                {tool.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-[10px] font-bold text-white/20 group-hover:text-white group-hover:border-white/20 transition-all">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="pt-6 flex gap-4">
                                <button className="flex-1 py-3 bg-cyber-light/10 border border-cyber-light/20 rounded-xl text-[10px] font-black uppercase tracking-widest text-cyber-light hover:bg-cyber-light hover:text-cyber-dark transition-all flex items-center justify-center gap-2">
                                    <Zap size={14} /> Initialize Access
                                </button>
                                <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-white/20 hover:text-white hover:bg-white/10 transition-all">
                                    <Bookmark size={18} />
                                </button>
                                <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-white/20 hover:text-white hover:bg-white/10 transition-all">
                                    <ExternalLink size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Resource Contribution Banner */}
            <section className="glass-card p-12 border-dashed border-white/10 flex flex-col items-center text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/20">
                    <Plus size={32} />
                </div>
                <div>
                    <h3 className="text-2xl font-black font-outfit uppercase tracking-tighter">Expand the Arsenal</h3>
                    <p className="text-white/30 text-sm max-w-md">Found a tool that changes the game? Submit it for review by the Command Council to receive XP rewards.</p>
                </div>
                <button className="cyber-button px-10 py-4">Propose Resource</button>
            </section>
        </div>
    );
}
