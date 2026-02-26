"use client";

import React, { useState } from "react";
import {
    Code2,
    ExternalLink,
    Github,
    Heart,
    MessageSquare,
    Search,
    Star,
    Zap,
    Filter,
    Plus,
    ArrowUp,
    Brain,
    Shield,
    Layers,
    ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SAMPLE_PROJECTS = [
    {
        id: "1",
        title: "AuraScan: AI Threat Intelligence",
        description: "A real-time packet analysis engine using Transformer models to detect complex zero-day exploits in distributed networks.",
        author: "CyberMage",
        category: "Both",
        thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        techStack: ["Python", "PyTorch", "Rust", "ELK"],
        upvotes: 245,
        comments: 32,
        isFeatured: true,
        github: "github.com/sentinel/aurascan"
    },
    {
        id: "2",
        title: "DeepShield IDS",
        description: "An open-source Intrusion Detection System that leverages Convolutional Neural Networks to classify network traffic anomalies.",
        author: "NeuralNinja",
        category: "Cyber",
        thumbnail: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=800&q=80",
        techStack: ["C++", "TensorFlow", "Linux"],
        upvotes: 189,
        comments: 14,
        isFeatured: false,
        github: "github.com/ninja/deepshield"
    },
    {
        id: "3",
        title: "Quantum GAN",
        description: "Research project on Generative Adversarial Networks optimized for quantum computing simulation environments.",
        author: "Astra_Dev",
        category: "AI",
        thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        techStack: ["Qiskit", "Python", "React"],
        upvotes: 156,
        comments: 8,
        isFeatured: false,
        github: "github.com/astra/quantum-gan"
    }
];

export default function ProjectShowcase() {
    const [filter, setFilter] = useState("All");
    const filteredProjects = filter === "All" ? SAMPLE_PROJECTS : SAMPLE_PROJECTS.filter(p => p.category === filter || filter === "All");

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-outfit font-black mb-2 flex items-center gap-3">
                        <Code2 className="text-cyber-light" />
                        Project <span className="neon-text">Showcase</span>
                    </h1>
                    <p className="text-white/50 text-sm">Discover and upvote the community's most advanced AI and Security systems.</p>
                </div>

                <div className="flex gap-4">
                    <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10">
                        {["All", "AI", "Cyber", "Both"].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all relative ${filter === f ? "text-white" : "text-white/40 hover:text-white/70"}`}
                            >
                                {filter === f && (
                                    <motion.div
                                        layoutId="activeProjFilter"
                                        className="absolute inset-0 bg-white/10 rounded-xl"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{f}</span>
                            </button>
                        ))}
                    </div>

                    <button className="cyber-button px-6 flex items-center gap-2">
                        <Plus size={18} />
                        <span>Submit Project</span>
                    </button>
                </div>
            </div>

            {/* Featured Project Hero */}
            <section className="relative group overflow-hidden rounded-[2.5rem] glass-card border-none h-96">
                <img
                    src={SAMPLE_PROJECTS[0].thumbnail}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                    alt="Featured"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/80 to-transparent" />

                <div className="absolute inset-0 p-12 flex flex-col justify-center max-w-xl space-y-6">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-yellow-500/30 flex items-center gap-2">
                            <Star size={12} fill="currentColor" /> Featured Innovation
                        </span>
                        <span className="px-3 py-1 bg-cyber-light/20 text-cyber-light text-[10px] font-black uppercase tracking-widest rounded-full border border-cyber-light/30">
                            {SAMPLE_PROJECTS[0].category}
                        </span>
                    </div>

                    <h2 className="text-4xl font-outfit font-black text-white group-hover:text-cyber-light transition-colors leading-tight">
                        {SAMPLE_PROJECTS[0].title}
                    </h2>

                    <p className="text-white/60 text-base leading-relaxed line-clamp-2">
                        {SAMPLE_PROJECTS[0].description}
                    </p>

                    <div className="flex items-center gap-6 pt-4">
                        <button className="cyber-button px-8 py-3">Explore Project</button>
                        <div className="flex items-center gap-2 text-white/40">
                            <Heart size={20} className="text-red-500" fill="currentColor" />
                            <span className="font-bold">{SAMPLE_PROJECTS[0].upvotes}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}

function ProjectCard({ project }: { project: any }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -10 }}
            className="glass-card flex flex-col overflow-hidden group border-white/5 hover:border-cyber-light/30 transition-all duration-500"
        >
            <div className="h-56 relative overflow-hidden">
                <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 bg-background-dark/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 flex items-center gap-2">
                    {project.category === 'AI' ? <Brain size={14} className="text-blue-500" /> :
                        project.category === 'Cyber' ? <Shield size={14} className="text-neon-purple" /> :
                            <Layers size={14} className="text-cyber-light" />}
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/70">{project.category}</span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6 justify-between">
                    <div className="flex gap-2">
                        <a href={`https://${project.github}`} className="p-3 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-all text-white">
                            <Github size={18} />
                        </a>
                        <button className="p-3 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-all text-white">
                            <ExternalLink size={18} />
                        </button>
                    </div>
                    <button className="cyber-button p-3">
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyber-light/30 to-neon-purple/30 flex items-center justify-center text-[10px] font-bold border border-white/10">
                            {project.author.substring(0, 2)}
                        </div>
                        <span className="text-xs text-white/40 font-bold uppercase tracking-wider">{project.author}</span>
                    </div>
                    <div className="text-[10px] text-white/30 font-bold">2d ago</div>
                </div>

                <h3 className="text-2xl font-black font-outfit text-white group-hover:text-cyber-light transition-colors mb-3 leading-tight">
                    {project.title}
                </h3>

                <p className="text-white/40 text-sm mb-8 line-clamp-3 leading-relaxed">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                    {project.techStack.map((tech: string) => (
                        <span key={tech} className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[9px] font-bold text-white/30 uppercase tracking-tighter">
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <button className="flex items-center gap-3 group/vote">
                        <div className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover/vote:bg-red-500/10 group-hover/vote:border-red-500/30 transition-all">
                            <ArrowUp size={18} className="text-white/20 group-hover/vote:text-red-500 transition-colors" />
                        </div>
                        <div>
                            <div className="text-sm font-black text-white">{project.upvotes}</div>
                            <div className="text-[9px] font-bold uppercase text-white/20 tracking-widest">Power Ups</div>
                        </div>
                    </button>

                    <button className="flex items-center gap-3 group/comment text-right">
                        <div>
                            <div className="text-sm font-black text-white">{project.comments}</div>
                            <div className="text-[9px] font-bold uppercase text-white/20 tracking-widest">Feedback</div>
                        </div>
                        <div className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover/comment:bg-cyber-light/10 group-hover/comment:border-cyber-light/30 transition-all">
                            <MessageSquare size={18} className="text-white/20 group-hover/comment:text-cyber-light transition-colors" />
                        </div>
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
