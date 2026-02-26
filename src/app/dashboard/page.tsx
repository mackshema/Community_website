"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
    Trophy,
    Users,
    Zap,
    ShieldCheck,
    ArrowUpRight,
    Code,
    Terminal
} from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8 pb-12">
            {/* Welcome Section */}
            <section>
                <h2 className="text-3xl font-outfit font-bold mb-2">Systems Online, <span className="neon-text">Sentinel</span></h2>
                <p className="text-white/50">Your current status is optimal. No security threats detected in your sector.</p>
            </section>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<Trophy className="text-yellow-500" />} label="Rank" value="#12" delta="+3" />
                <StatCard icon={<Zap className="text-cyber-light" />} label="Total Points" value="1,240" delta="+150" />
                <StatCard icon={<Users className="text-neon-purple" />} label="Team Rank" value="Gold IV" />
                <StatCard icon={<ShieldCheck className="text-green-500" />} label="Verified" value="Protocols Active" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Active Events */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold font-outfit uppercase tracking-tighter">Priority Missions</h3>
                        <Link href="/dashboard/events" className="text-cyber-light text-xs hover:underline flex items-center gap-1">
                            Initialize Full View <ArrowUpRight size={14} />
                        </Link>
                    </div>

                    <div className="space-y-4">
                        <EventCard
                            type="Hackathon"
                            title="SecureAI 2026: Global Challenge"
                            time="Starts in 2d 14h"
                            participants={450}
                            tags={["AI", "Security", "Python"]}
                        />
                        <EventCard
                            type="Workshop"
                            title="Neural Network Vulnerabilities & Exploits"
                            time="Happening Now"
                            participants={89}
                            active
                            tags={["Research", "Live"]}
                        />
                    </div>
                </div>

                {/* Global Leaderboard Snippet */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold font-outfit uppercase tracking-tighter">Top Contenders</h3>
                    <div className="glass-card p-6 space-y-4">
                        <LeaderboardItem rank={1} name="CyberMage" points={4500} />
                        <LeaderboardItem rank={2} name="NeuralNinja" points={4280} />
                        <LeaderboardItem rank={3} name="DataGhost" points={3900} />
                        <LeaderboardItem rank={4} name="AnonPlayer" points={3500} />
                        <Link href="/dashboard/leaderboard">
                            <button className="w-full py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-xs font-black uppercase tracking-widest mt-4">
                                View Full Standings
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Recent Feed Activity */}
            <section className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold font-outfit uppercase tracking-tighter">Network Activity</h3>
                    <Link href="/dashboard/feed" className="text-cyber-light text-xs hover:underline flex items-center gap-1">
                        Access Live Broadcasts <ArrowUpRight size={14} />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FeedCard
                        user="Satoshi_X"
                        time="12m ago"
                        content="Just managed to secure my first LLM using prompt injection guards! Check out the repo."
                        likes={24}
                    />
                    <FeedCard
                        user="NeuralRoot"
                        time="1h ago"
                        content="Working on a new 3D visualization for network packet analysis. Coming soon to the community."
                        likes={42}
                    />
                </div>
            </section>
        </div>
    );
}

function StatCard({ icon, label, value, delta }: { icon: React.ReactNode; label: string; value: string; delta?: string }) {
    return (
        <div className="glass-card p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {icon}
            </div>
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 rounded-lg">
                    {icon}
                </div>
                <span className="text-sm text-white/50">{label}</span>
            </div>
            <div className="flex items-end justify-between">
                <h4 className="text-3xl font-bold font-outfit">{value}</h4>
                {delta && (
                    <span className="text-green-500 text-sm font-bold flex items-center gap-1 mb-1">
                        <ArrowUpRight size={14} /> {delta}
                    </span>
                )}
            </div>
        </div>
    );
}

function EventCard({ type, title, time, participants, tags, active }: any) {
    return (
        <div className="glass-card p-6 hover:bg-white/10 transition-colors border-l-4 border-l-cyber-light cursor-pointer group">
            <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                    <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded bg-white/5 mb-2 inline-block ${active ? "text-neon-purple" : "text-cyber-light"}`}>
                        {type}
                    </span>
                    <h4 className="text-xl font-bold mb-2 group-hover:text-cyber-light transition-colors">{title}</h4>
                    <div className="flex items-center gap-4 text-white/50 text-sm">
                        <span className="flex items-center gap-1"><Terminal size={14} /> {time}</span>
                        <span className="flex items-center gap-1"><Users size={14} /> {participants} joined</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    {tags.map((tag: string) => (
                        <span key={tag} className="text-xs px-3 py-1 bg-white/5 rounded-full border border-white/10">#{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}

function LeaderboardItem({ rank, name, points }: any) {
    return (
        <div className="flex items-center justify-between p-2 hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
                <span className={`w-6 text-center font-bold font-outfit ${rank === 1 ? "text-yellow-500" : rank === 2 ? "text-slate-400" : rank === 3 ? "text-amber-600" : "text-white/30"}`}>
                    0{rank}
                </span>
                <div className="w-8 h-8 rounded-full bg-white/10" />
                <span className="font-medium">{name}</span>
            </div>
            <span className="text-cyber-light font-bold text-sm tracking-tighter">{points} XP</span>
        </div>
    );
}

function FeedCard({ user, time, content, likes }: any) {
    return (
        <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600" />
                <div>
                    <h5 className="font-bold text-sm">@{user}</h5>
                    <p className="text-[10px] text-white/30">{time}</p>
                </div>
                <button className="ml-auto text-white/30 hover:text-white transition-colors">
                    <Code size={18} />
                </button>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
                {content}
            </p>
            <div className="flex items-center gap-4 pt-2 text-white/40">
                <button className="flex items-center gap-1 hover:text-red-400 transition-colors text-xs">
                    ❤️ {likes}
                </button>
                <button className="flex items-center gap-1 hover:text-cyber-light transition-colors text-xs">
                    💬 12 comments
                </button>
            </div>
        </div>
    );
}
