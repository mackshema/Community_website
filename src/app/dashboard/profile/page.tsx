"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
    User,
    MapPin,
    Briefcase,
    Github,
    Linkedin,
    Globe,
    Award,
    Zap,
    Edit3,
    Plus,
    ExternalLink,
    Shield,
    Brain,
    Code2
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

const SAMPLE_USER = {
    name: "Cyber Sentinel",
    college: "Vellore Institute of Technology",
    specialization: "Both",
    role: "admin",
    bio: "Full-stack developer with a passion for AI-driven security systems. Currently researching neural network vulnerabilities and developing automated threat detection protocols.",
    skills: ["Python", "TensorFlow", "React", "Node.js", "Solidity", "Penetration Testing", "LLM Security"],
    github: "github.com/cybersentinel",
    linkedin: "linkedin.com/in/cybersentinel",
    points: 1240,
    banner: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
    badges: [
        { name: "First Hack", icon: "🏆", date: "2026-01-15" },
        { name: "Bug Hunter", icon: "💎", date: "2026-02-01" },
        { name: "AI Whisperer", icon: "🧠", date: "2026-02-10" }
    ],
    projects: [
        {
            name: "NeuralShield",
            description: "An AI-powered firewall that uses deep learning to identify and block novel injection attacks in real-time.",
            url: "github.com/sentinel/neuralshield",
            techStack: ["Python", "PyTorch", "Rust"]
        },
        {
            name: "SecureFlow",
            description: "Automated security auditing tool for distributed React applications using static analysis.",
            url: "github.com/sentinel/secureflow",
            techStack: ["TypeScript", "Next.js", "ESLint"]
        }
    ]
};

export default function ProfilePage() {
    const { user: fbUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [userData, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const fetchProfile = useCallback(async () => {
        if (!fbUser) return;
        try {
            const res = await fetch(`/api/profile/${fbUser.uid}`);
            const data = await res.json();
            if (data.success) {
                setUserData(data.user);
            }
        } catch (err) {
            console.error("Fetch profile failed:", err);
        } finally {
            setLoading(false);
        }
    }, [fbUser]);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    const activeUser = userData || {
        ...SAMPLE_USER,
        name: fbUser?.displayName || fbUser?.email?.split("@")[0] || "Sentinel",
        avatar: fbUser?.photoURL || SAMPLE_USER.avatar
    };

    if (loading && !userData) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-cyber-light/20 border-t-cyber-light rounded-full animate-spin" />
                    <p className="text-white/40 font-black uppercase tracking-widest text-xs">Synchronizing Identity...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-20">
            {/* Header / Banner Section */}
            <section className="relative h-64 md:h-80 rounded-3xl overflow-hidden glass-card border-none">
                <img
                    src={SAMPLE_USER.banner}
                    alt="Profile Banner"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent" />

                <button className="absolute top-6 right-6 p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 hover:bg-white/20 transition-all">
                    <Edit3 size={18} />
                </button>

                <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col md:flex-row items-end gap-6 translate-y-12 md:translate-y-16">
                    <div className="relative group">
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-gradient-to-br from-cyber-light to-neon-purple p-1 shadow-2xl">
                            <img
                                src={SAMPLE_USER.avatar}
                                alt={SAMPLE_USER.name}
                                className="w-full h-full object-cover rounded-[1.4rem]"
                            />
                        </div>
                        <button className="absolute bottom-2 right-2 p-2 bg-cyber-dark rounded-lg border border-cyber-light/30 text-cyber-light">
                            <Plus size={16} />
                        </button>
                    </div>

                    <div className="flex-1 pb-4 md:pb-16 text-center md:text-left">
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                            <h1 className="text-3xl md:text-4xl font-outfit font-black text-white">{SAMPLE_USER.name}</h1>
                            <div className="flex items-center justify-center md:justify-start gap-2">
                                <span className="px-3 py-1 bg-cyber-light/20 text-cyber-light border border-cyber-light/30 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                    {SAMPLE_USER.role}
                                </span>
                                <span className="px-3 py-1 bg-neon-purple/20 text-neon-purple border border-neon-purple/30 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                    Ranked #{Math.floor(Math.random() * 100)}
                                </span>
                            </div>
                        </div>
                        <p className="flex items-center justify-center md:justify-start gap-2 text-white/50 text-sm">
                            <MapPin size={14} /> {SAMPLE_USER.college}
                        </p>
                    </div>

                    <div className="pb-16 flex gap-3">
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="cyber-button px-6 py-3 flex items-center gap-2"
                        >
                            <Edit3 size={18} />
                            <span>Edit Profile</span>
                        </button>
                    </div>
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-12">
                {/* Left Column: Info & Stats */}
                <div className="space-y-8">
                    {/* About Section */}
                    <div className="glass-card p-6 space-y-4">
                        <h3 className="text-xl font-bold font-outfit flex items-center gap-2">
                            <User size={18} className="text-cyber-light" />
                            Biography
                        </h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                            {SAMPLE_USER.bio}
                        </p>
                        <div className="pt-4 flex flex-wrap gap-2 border-t border-white/5 pt-6">
                            <SocialLink icon={<Github size={16} />} label="GitHub" href={SAMPLE_USER.github} />
                            <SocialLink icon={<Linkedin size={16} />} label="LinkedIn" href={SAMPLE_USER.linkedin} />
                            <SocialLink icon={<Globe size={16} />} label="Portfolio" href="#" />
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className="glass-card p-6 grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-cyber-light/20 transition-all">
                            <div className="text-2xl font-black font-outfit text-cyber-light">{SAMPLE_USER.points}</div>
                            <div className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Total XP</div>
                        </div>
                        <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-neon-purple/20 transition-all">
                            <div className="text-2xl font-black font-outfit text-neon-purple">{SAMPLE_USER.badges.length}</div>
                            <div className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Badges</div>
                        </div>
                    </div>

                    {/* Specialization */}
                    <div className="glass-card p-6 space-y-4">
                        <h3 className="text-xl font-bold font-outfit">Specialization</h3>
                        <div className="relative h-20 bg-white/5 rounded-2xl flex items-center justify-between px-8 overflow-hidden">
                            <div className={`absolute inset-0 bg-gradient-to-r ${SAMPLE_USER.specialization === 'AI' ? 'from-blue-500/20' : SAMPLE_USER.specialization === 'Cyber' ? 'from-purple-500/20' : 'from-blue-500/10 to-purple-500/10'} opacity-50`} />
                            <div className="flex items-center gap-3 relative z-10">
                                <Brain className={SAMPLE_USER.specialization === 'AI' || SAMPLE_USER.specialization === 'Both' ? "text-cyber-light" : "text-white/20"} />
                                <span className="font-bold">AI</span>
                            </div>
                            <div className="h-8 w-px bg-white/10" />
                            <div className="flex items-center gap-3 relative z-10">
                                <span className="font-bold">Cyber</span>
                                <Shield className={SAMPLE_USER.specialization === 'Cyber' || SAMPLE_USER.specialization === 'Both' ? "text-neon-purple" : "text-white/20"} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Skills & Projects */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Skills */}
                    <div className="glass-card p-8">
                        <h3 className="text-xl font-bold font-outfit mb-6 flex items-center gap-2">
                            <Briefcase size={20} className="text-cyber-light" />
                            Technical Arsenal
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {SAMPLE_USER.skills.map(skill => (
                                <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:border-cyber-light/40 hover:bg-cyber-light/5 transition-all cursor-default">
                                    {skill}
                                </span>
                            ))}
                            <button className="px-4 py-2 border border-dashed border-white/20 rounded-xl text-sm text-white/30 hover:border-white/40 hover:text-white transition-all">
                                + Add Skill
                            </button>
                        </div>
                    </div>

                    {/* Projects */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold font-outfit flex items-center gap-2">
                                <Code2 size={20} className="text-neon-purple" />
                                Project Showcase
                            </h3>
                            <button className="text-cyber-light text-sm flex items-center gap-1 hover:underline">
                                <Plus size={14} /> Add Project
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {SAMPLE_USER.projects.map((project, idx) => (
                                <div key={idx} className="glass-card p-6 flex flex-col group hover:bg-white/10 transition-colors">
                                    <div className="flex items-start justify-between mb-4">
                                        <h4 className="text-xl font-bold group-hover:text-cyber-light transition-colors">{project.name}</h4>
                                        <a href={project.url} className="p-2 bg-white/5 rounded-lg text-white/40 hover:text-white transition-colors">
                                            <ExternalLink size={16} />
                                        </a>
                                    </div>
                                    <p className="text-white/50 text-sm mb-6 flex-1 line-clamp-3">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map(tech => (
                                            <span key={tech} className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/5 text-white/40">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Badges Section */}
                    <div className="glass-card p-8">
                        <h3 className="text-xl font-bold font-outfit mb-6 flex items-center gap-2">
                            <Award size={22} className="text-yellow-500" />
                            Achievement Badges
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                            {SAMPLE_USER.badges.map((badge, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    className="flex flex-col items-center gap-2 group cursor-pointer"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 flex items-center justify-center text-3xl shadow-lg shadow-black/50 group-hover:shadow-cyber-light/20 group-hover:border-cyber-light/40 transition-all">
                                        {badge.icon}
                                    </div>
                                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-tighter text-center">{badge.name}</span>
                                </motion.div>
                            ))}
                            <div className="flex flex-col items-center gap-2 opacity-20">
                                <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-white/20 flex items-center justify-center text-xl">
                                    ?
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-tighter">Locked</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function SocialLink({ icon, label, href }: { icon: React.ReactNode; label: string; href: string }) {
    return (
        <a
            href={href}
            className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg text-xs text-white/40 hover:bg-white/10 hover:text-white transition-all border border-white/5"
        >
            {icon}
            <span>{label}</span>
        </a>
    );
}
