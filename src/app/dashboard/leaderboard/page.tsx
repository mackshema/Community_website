"use client";

import React, { useState } from "react";
import {
    Trophy,
    Medal,
    Star,
    ArrowUp,
    ArrowDown,
    Brain,
    Shield,
    Globe,
    Zap,
    CheckCircle2,
    Calendar,
    Layout
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useCallback } from "react";

const CATEGORIES = [
    { id: "overall", name: "Overall Ranking", icon: <Globe size={18} />, color: "cyber-light" },
    { id: "ai", name: "AI Leaderboard", icon: <Brain size={18} />, color: "blue-500" },
    { id: "cyber", name: "Cyber Leaderboard", icon: <Shield size={18} />, color: "neon-purple" },
];

export default function LeaderboardPage() {
    const [activeCategory, setActiveCategory] = useState("overall");
    const [leaderboard, setLeaderboard] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchLeaderboard = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch(`/api/leaderboard?category=${activeCategory}`);
            const data = await res.json();
            if (data.success) {
                setLeaderboard(data.leaderboard);
            }
        } catch (err) {
            console.error("Leaderboard fetch failed:", err);
        } finally {
            setLoading(false);
        }
    }, [activeCategory]);

    useEffect(() => {
        fetchLeaderboard();
    }, [fetchLeaderboard]);

    if (loading && leaderboard.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
                <div className="w-12 h-12 border-4 border-cyber-light/20 border-t-cyber-light rounded-full animate-spin" />
                <p className="text-white/40 font-black uppercase tracking-widest text-xs italic">Syncing with Node Network...</p>
            </div>
        );
    }

    const data = leaderboard;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-outfit font-bold mb-2">Network <span className="neon-text">Leaderboard</span></h1>
                    <p className="text-white/50">Calculated based on events, projects, and community contributions.</p>
                </div>

                {/* Category Switcher */}
                <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all relative ${activeCategory === cat.id ? "text-white" : "text-white/40 hover:text-white/70"
                                }`}
                        >
                            {activeCategory === cat.id && (
                                <motion.div
                                    layoutId="activeCategory"
                                    className="absolute inset-0 bg-white/10 rounded-xl"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className={activeCategory === cat.id ? `text-cyber-light` : ""}>{cat.icon}</span>
                            <span className="relative z-10">{cat.id.toUpperCase()}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Ranking Criteria Summary */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <CriteriaItem icon={<Calendar size={14} />} label="Events" />
                <CriteriaItem icon={<Layout size={14} />} label="Projects" />
                <CriteriaItem icon={<CheckCircle2 size={14} />} label="Quizzes" />
                <CriteriaItem icon={<Star size={14} />} label="Contributions" />
                <CriteriaItem icon={<Zap size={14} />} label="Hackathons" />
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-10"
                >
                    {/* Top 3 Podiums */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
                        <Podium rank={2} data={data[1]} height="h-64" />
                        <Podium rank={1} data={data[0]} height="h-80" />
                        <Podium rank={3} data={data[2]} height="h-56" />
                    </div>

                    {/* Full List */}
                    <div className="glass-card overflow-hidden">
                        <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center">
                            <h3 className="font-bold">Standings: {CATEGORIES.find(c => c.id === activeCategory)?.name}</h3>
                            <div className="text-xs text-white/40 italic">Syncing with blockchain protocols...</div>
                        </div>
                        <div className="divide-y divide-white/5">
                            {data.map((player: any) => (
                                <div key={player.id} className="p-4 hover:bg-white/5 transition-all flex items-center justify-between group">
                                    <div className="flex items-center gap-6">
                                        <span className={`w-8 text-center font-outfit font-bold text-xl ${player.rank <= 3 ? "text-cyber-light" : "text-white/20"}`}>
                                            {player.rank.toString().padStart(2, '0')}
                                        </span>
                                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyber-light/20 to-neon-purple/20 flex items-center justify-center font-black text-cyber-light border border-cyber-light/30 group-hover:scale-110 transition-transform">
                                            {player.avatar}
                                        </div>
                                        <div>
                                            <div className="font-bold flex items-center gap-2 text-lg">
                                                {player.name}
                                                {player.rank === 1 && <Trophy size={16} className="text-yellow-500" />}
                                            </div>
                                            <div className="flex items-center gap-4 text-[10px] text-white/30 uppercase font-bold tracking-widest mt-1">
                                                <span className="flex items-center gap-1"><Calendar size={10} /> {player.stats.events} Events</span>
                                                <span className="flex items-center gap-1"><Layout size={10} /> {player.stats.projects} Proj</span>
                                                <span className="flex items-center gap-1 text-cyber-light"><Zap size={10} /> IQ: {player.stats.score}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-10">
                                        <div className="text-right">
                                            <div className="text-2xl font-black font-outfit text-white group-hover:text-cyber-light transition-colors">{player.points}</div>
                                            <div className="text-[10px] text-white/40 uppercase font-bold">Total Power</div>
                                        </div>
                                        <div className="w-10 flex justify-center">
                                            {player.delta === "up" ? <ArrowUp size={24} className="text-green-500 drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]" /> :
                                                player.delta === "down" ? <ArrowDown size={24} className="text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.4)]" /> :
                                                    <div className="w-3 h-3 rounded-full bg-white/20" />}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

function Podium({ rank, data, height }: any) {
    if (!data) return <div className="hidden md:block" />;

    const rankColors: any = {
        1: "from-yellow-400 to-amber-600",
        2: "from-slate-300 to-slate-500",
        3: "from-amber-700 to-amber-900"
    };

    return (
        <div className="relative flex flex-col items-center group">
            <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${rankColors[rank]} p-[2px] mb-6 relative z-10 shadow-[0_0_40px_rgba(0,0,0,0.5)] group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500`}>
                <div className="w-full h-full rounded-[1.4rem] bg-background-dark flex items-center justify-center overflow-hidden font-black text-3xl">
                    {data.avatar}
                </div>
                <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-background-dark border-2 border-white/10 flex items-center justify-center shadow-xl">
                    {rank === 1 ? <Trophy size={20} className="text-yellow-500" /> : <Medal size={20} className="text-white/50" />}
                </div>
            </div>

            <div className="text-center mb-6">
                <h4 className="font-black text-xl text-white group-hover:text-cyber-light transition-colors">{data.name}</h4>
                <p className="text-cyber-light font-black text-lg">{data.points} XP</p>
            </div>

            <div className={`w-full ${height} glass-card relative flex flex-col items-center justify-end pb-10 overflow-hidden border-white/5`}>
                <div className={`absolute inset-0 bg-gradient-to-t ${rankColors[rank]} opacity-[0.03]`} />
                <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 0.1, scale: 1 }}
                    className="text-8xl font-black font-outfit italic"
                >
                    {rank}
                </motion.span>
            </div>
        </div>
    );
}

function CriteriaItem({ icon, label }: { icon: React.ReactNode, label: string }) {
    return (
        <div className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl border border-white/5 text-[10px] font-bold uppercase tracking-widest text-white/40">
            <span className="text-white/20">{icon}</span>
            {label}
        </div>
    );
}
