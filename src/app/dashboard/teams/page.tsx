"use client";

import React, { useState } from "react";
import {
    Users,
    UserPlus,
    Search,
    Filter,
    Shield,
    Brain,
    Plus,
    CheckCircle2,
    MoreHorizontal,
    ChevronRight,
    User,
    Zap,
    Globe,
    Settings,
    MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SAMPLE_TEAMS = [
    {
        id: "1",
        name: "Neural Knights",
        event: "SecureAI 2026",
        leader: "CyberMage",
        members: ["CyberMage", "NeuralNinja", "DataGhost"],
        maxMembers: 4,
        requiredSkills: ["Python", "PyTorch", "Rust"],
        description: "Building a neural-firewall for large language models. Focused on prompt injection defense.",
        status: "open"
    },
    {
        id: "2",
        name: "Zero Day Squad",
        event: "SecureAI 2026",
        leader: "Satoshi_X",
        members: ["Satoshi_X", "RootAccess"],
        maxMembers: 4,
        requiredSkills: ["Solidity", "Penetration Testing"],
        description: "Auditing smart contracts for decentralized finance protocols. Looking for a security researcher.",
        status: "open"
    },
    {
        id: "3",
        name: "Deep Vision",
        event: "Regional Tech Meetup",
        leader: "Astra_Dev",
        members: ["Astra_Dev", "PixelPioneer", "GlowGraph"],
        maxMembers: 3,
        requiredSkills: ["Computer Vision", "TensorFlow"],
        description: "Optimizing real-time object detection for edge devices.",
        status: "full"
    }
];

export default function TeamsPage() {
    const [activeTab, setActiveTab] = useState("browse"); // browse, matchmaking, my-team
    const [searchQuery, setSearchQuery] = useState("");
    const [showCreateModal, setShowCreateModal] = useState(false);

    return (
        <div className="space-y-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-outfit font-black mb-2 flex items-center gap-3">
                        <Users className="text-cyber-light" />
                        Strategic <span className="neon-text">Alliances</span>
                    </h1>
                    <p className="text-white/50 text-sm">Form teams, recruit experts, or join waitlists for high-stakes missions.</p>
                </div>

                <div className="flex gap-4">
                    <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10">
                        {["browse", "matchmaking", "my-team"].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all relative ${activeTab === tab ? "text-white" : "text-white/40 hover:text-white/70"}`}
                            >
                                {activeTab === tab && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-white/10 rounded-xl"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{tab.replace("-", " ")}</span>
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="cyber-button px-6 flex items-center gap-2"
                    >
                        <Plus size={18} />
                        <span>Initiate Team</span>
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === "browse" && (
                    <motion.div
                        key="browse"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        {/* Search & Filter */}
                        <div className="flex flex-col md:flex-row gap-4 mb-8">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search teams by name, skill, or event..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors"
                                />
                            </div>
                            <button className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2 text-white/50 hover:bg-white/10 transition-colors font-bold text-sm">
                                <Filter size={18} />
                                <span>Filters</span>
                            </button>
                        </div>

                        {/* Teams Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {SAMPLE_TEAMS.map(team => (
                                <TeamCard key={team.id} team={team} />
                            ))}
                        </div>
                    </motion.div>
                )}

                {activeTab === "matchmaking" && (
                    <motion.div
                        key="matchmaking"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="glass-card p-12 flex flex-col items-center text-center space-y-8 border-cyber-light/10"
                    >
                        <div className="w-24 h-24 rounded-full bg-cyber-light/10 flex items-center justify-center text-cyber-light relative">
                            <div className="absolute inset-0 rounded-full border border-cyber-light/30 animate-ping" />
                            <Brain size={48} />
                        </div>
                        <div className="max-w-md">
                            <h2 className="text-3xl font-black font-outfit mb-4 uppercase tracking-tighter">Matchmaking <span className="neon-text">Protocol</span></h2>
                            <p className="text-white/40 leading-relaxed italic">
                                "Sit back, Sentinel. Our neural engine will analyze your skills and aspirations to find the perfect alliance for the next mission."
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <button className="cyber-button px-10 py-4 text-lg">Initialize Engine</button>
                            <button className="px-10 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-bold">Preferences</button>
                        </div>
                        <div className="pt-8 grid grid-cols-3 gap-12 border-t border-white/5 w-full max-w-lg">
                            <div>
                                <div className="text-2xl font-black text-white">420</div>
                                <div className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Sentinels In Queue</div>
                            </div>
                            <div>
                                <div className="text-2xl font-black text-cyber-light">98%</div>
                                <div className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Match Accuracy</div>
                            </div>
                            <div>
                                <div className="text-2xl font-black text-neon-purple">12s</div>
                                <div className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Avg. Formation</div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === "my-team" && (
                    <motion.div
                        key="my-team"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex flex-col items-center justify-center h-64 glass-card border-dashed border-white/10 opacity-50"
                    >
                        <Users size={48} className="text-white/20 mb-4" />
                        <p className="text-white/40 font-bold uppercase tracking-widest text-xs">No active alliance detected.</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Create Team Modal Placeholder */}
            <AnimatePresence>
                {showCreateModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background-dark/80 backdrop-blur-xl">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="glass-card w-full max-w-2xl p-10 relative"
                        >
                            <button
                                onClick={() => setShowCreateModal(false)}
                                className="absolute top-6 right-6 p-2 text-white/20 hover:text-white transition-colors"
                            >
                                <MoreHorizontal size={24} />
                            </button>
                            <h2 className="text-3xl font-black font-outfit mb-8 uppercase tracking-tighter">Forge <span className="neon-text">New Alliance</span></h2>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Alliance Identity</label>
                                    <input className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors" placeholder="e.g. Phantom Operatives" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Mission Assignment (Event)</label>
                                    <select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors">
                                        <option>SecureAI 2026</option>
                                        <option>Regional Tech Meetup</option>
                                        <option>Cyber Summit Hackathon</option>
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Squad Limit</label>
                                        <input type="number" defaultValue={4} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Required Expertise</label>
                                        <input className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors" placeholder="e.g. LLM Security, Solidity" />
                                    </div>
                                </div>
                                <div className="pt-6">
                                    <button className="cyber-button w-full py-4 text-lg font-black uppercase tracking-widest">Initialize Formation</button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function TeamCard({ team }: { team: any }) {
    return (
        <motion.div
            whileHover={{ scale: 1.01 }}
            className={`glass-card p-8 flex flex-col group border-white/5 hover:border-cyber-light/20 transition-all ${team.status === 'full' ? 'opacity-70' : ''}`}
        >
            <div className="flex justify-between items-start mb-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-black font-outfit uppercase tracking-tighter group-hover:text-cyber-light transition-colors">{team.name}</h3>
                        {team.status === 'full' ? (
                            <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded uppercase text-[8px] font-black text-white/30 tracking-widest">Locked</span>
                        ) : (
                            <span className="px-2 py-0.5 bg-cyber-light text-cyber-dark rounded uppercase text-[8px] font-black tracking-widest">Active Recruitment</span>
                        )}
                    </div>
                    <div className="text-[10px] text-neon-purple font-black uppercase tracking-widest flex items-center gap-1">
                        <Zap size={10} /> Mission: {team.event}
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    <span className="text-xl font-black text-white">{team.members.length}</span>
                    <span className="text-white/30 text-xs mt-1 font-bold">/ {team.maxMembers}</span>
                </div>
            </div>

            <p className="text-white/50 text-sm mb-8 leading-relaxed italic">
                "{team.description}"
            </p>

            <div className="space-y-6 mt-auto">
                {/* Expertise Required */}
                <div>
                    <div className="text-[9px] uppercase font-black tracking-[0.2em] text-white/20 mb-3 ml-1">Requested Arsenal</div>
                    <div className="flex flex-wrap gap-2">
                        {team.requiredSkills.map((skill: string) => (
                            <span key={skill} className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-[10px] font-bold text-white/40 group-hover:border-cyber-light/20 group-hover:text-white transition-colors">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Operatives */}
                <div className="flex items-center justify-between">
                    <div className="flex -space-x-3">
                        {team.members.map((member: string, i: number) => (
                            <div key={i} className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-light/20 to-neon-purple/20 border-2 border-background-dark flex items-center justify-center font-bold text-xs ring-1 ring-white/5 group-hover:ring-cyber-light/30 transition-all">
                                {member.substring(0, 2)}
                            </div>
                        ))}
                        {team.members.length < team.maxMembers && (
                            <div className="w-10 h-10 rounded-xl bg-white/5 border-2 border-dashed border-white/10 flex items-center justify-center text-white/20">
                                +
                            </div>
                        )}
                    </div>

                    <button
                        disabled={team.status === 'full'}
                        className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${team.status === 'full'
                                ? 'bg-white/5 text-white/20 cursor-not-allowed'
                                : 'bg-white/10 text-white hover:bg-cyber-light hover:text-cyber-dark shadow-xl shadow-black/50'
                            }`}
                    >
                        {team.status === 'full' ? 'Deployment Ready' : 'Request Join'}
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
