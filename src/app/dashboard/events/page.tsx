"use client";

import React, { useState, useEffect } from "react";
import {
    Calendar,
    MapPin,
    Users,
    ArrowRight,
    Clock,
    Plus,
    Filter,
    Megaphone,
    Layout,
    Terminal,
    Trophy,
    ExternalLink
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

const SAMPLE_EVENTS = [
    {
        id: "1",
        title: "SecureAI 2026: The Global Hackathon",
        type: "hackathon",
        description: "Build the next generation of AI-driven security tools in this 48-hour global sprint. Winners get to present at the Cyber Summit.",
        date: new Date(Date.now() + 1000 * 60 * 60 * 48), // 2 days away
        location: "Online / Virtual Matrix",
        participants: 1240,
        tags: ["AI", "Rust", "Security"],
        poster: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: "2",
        title: "Advanced Poster Presentation: Neural Ethics",
        type: "poster",
        description: "Researchers present their findings on adversarial machine learning and ethical AI boundaries.",
        date: new Date(Date.now() + 1000 * 60 * 60 * 5), // 5 hours away
        location: "Main Auditorium, Sector 7",
        participants: 89,
        tags: ["Research", "Ethics", "Poster"],
        poster: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: "3",
        title: "Rotation Event: Regional Tech Meetup",
        type: "rotation",
        description: "The AI community rotates to local urban centers to showcase regional talent.",
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days away
        location: "Downtown Tech Hub",
        college: "Tech City Institute",
        participants: 250,
        tags: ["Networking", "Community"],
        poster: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80"
    }
];

const NETWORK_BROADCASTS = [
    { title: "Quantum Encryption Standards Updated", time: "2h ago", category: "Security" },
    { title: "New AI Model 'Astra-1' Released for Testing", time: "5h ago", category: "AI" },
    { title: "Regional Hackathon Series: Sector 4 Open", time: "1d ago", category: "Events" },
];

export default function EventsPage() {
    const [filter, setFilter] = useState("all");
    const filteredEvents = filter === "all" ? SAMPLE_EVENTS : SAMPLE_EVENTS.filter(e => e.type === filter);

    return (
        <div className="space-y-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-outfit font-black mb-2">Priority <span className="neon-text">Missions</span></h1>
                    <p className="text-white/50 text-sm">Real-time alerts for hackathons, poster sessions, and regional rotations.</p>
                </div>

                <div className="flex gap-4">
                    <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
                        {["all", "hackathon", "poster", "rotation"].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${filter === f ? "bg-cyber-light text-cyber-dark shadow-lg shadow-cyber-light/20" : "text-white/40 hover:text-white/70"}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    <Link href="/dashboard/events/admin">
                        <button className="cyber-button px-6 flex items-center gap-2">
                            <Plus size={18} />
                            <span>Host Mission</span>
                        </button>
                    </Link>
                </div>
            </div>

            {/* Featured / Active Mission Banner */}
            <section className="relative h-96 rounded-3xl overflow-hidden glass-card group">
                <img
                    src={SAMPLE_EVENTS[0].poster}
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                    alt="Featured Event"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/40 to-transparent" />

                <div className="absolute inset-0 p-10 flex flex-col justify-center max-w-2xl">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="px-3 py-1 bg-neon-purple text-white text-[10px] font-black uppercase tracking-widest rounded-full animate-pulse flex items-center gap-2">
                            <Megaphone size={12} /> Active Enrollment
                        </span>
                        <Countdown date={SAMPLE_EVENTS[0].date} />
                    </div>
                    <h2 className="text-5xl font-outfit font-black mb-4 leading-tight">
                        {SAMPLE_EVENTS[0].title}
                    </h2>
                    <p className="text-white/60 text-lg mb-8 line-clamp-2">
                        {SAMPLE_EVENTS[0].description}
                    </p>
                    <div className="flex gap-4">
                        <Link href={`/dashboard/teams?event=${SAMPLE_EVENTS[0].id}`}>
                            <button className="cyber-button px-8 py-4 text-lg">Initialize Setup</button>
                        </Link>
                        <button className="px-8 py-4 rounded-xl border border-white/20 hover:bg-white/10 backdrop-blur-md transition-all font-bold">Details</button>
                    </div>
                </div>
            </section>

            {/* Network News / News Module */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-xl font-bold font-outfit flex items-center gap-2">
                        <Megaphone size={20} className="text-cyber-light" />
                        Network Broadcasts
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {NETWORK_BROADCASTS.map((news, i) => (
                            <div key={i} className="glass-card p-4 flex items-center justify-between group hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                                        <Zap size={18} className="text-white/20 group-hover:text-cyber-light transition-colors" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold leading-tight group-hover:text-white transition-colors">{news.title}</div>
                                        <div className="text-[10px] text-white/30 font-bold uppercase tracking-wider">{news.category} • {news.time}</div>
                                    </div>
                                </div>
                                <ArrowRight size={14} className="text-white/10 group-hover:text-cyber-light" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card p-6 border-neon-purple/20 bg-neon-purple/5 flex flex-col justify-center items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-neon-purple/20 flex items-center justify-center text-neon-purple shadow-[0_0_30px_rgba(188,19,254,0.3)]">
                        <Clock size={32} />
                    </div>
                    <div>
                        <h4 className="font-black text-xl">Next Regional Sync</h4>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Sector 4 Node Rotation</p>
                    </div>
                    <div className="text-3xl font-black font-mono text-neon-purple">04:12:35</div>
                    <button className="w-full py-2 bg-neon-purple/20 border border-neon-purple/30 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-neon-purple/40 transition-all">Details</button>
                </div>
            </div>

            {/* Event List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
                {filteredEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
}

function Countdown({ date }: { date: Date }) {
    const [timeLeft, setTimeLeft] = useState<any>(null);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = date.getTime() - now;

            if (distance < 0) {
                clearInterval(timer);
                setTimeLeft("00:00:00");
            } else {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
            }
        }, 1000);
        return () => clearInterval(timer);
    }, [date]);

    return (
        <div className="flex items-center gap-2 text-cyber-light font-mono text-sm font-bold bg-white/5 px-3 py-1 rounded-full border border-cyber-light/20">
            <Clock size={14} />
            <span>{timeLeft || "--:--:--"}</span>
        </div>
    );
}

function EventCard({ event }: { event: any }) {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="glass-card flex flex-col overflow-hidden border-white/5 hover:border-white/20 transition-all group"
        >
            <div className="h-48 relative overflow-hidden">
                <img src={event.poster} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-widest shadow-xl
              ${event.type === 'hackathon' ? 'bg-red-500' : event.type === 'poster' ? 'bg-cyber-light text-cyber-dark' : 'bg-neon-purple'}
            `}>
                        {event.type}
                    </span>
                </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] text-white/40 flex items-center gap-1 uppercase tracking-widest font-bold">
                        <Calendar size={12} /> {event.date.toLocaleDateString()}
                    </span>
                    <div className="text-[10px] text-cyber-light font-bold flex items-center gap-1">
                        <Users size={12} /> {event.participants} Sentinels
                    </div>
                </div>

                <h4 className="text-xl font-bold mb-3 group-hover:text-cyber-light transition-colors line-clamp-2">
                    {event.title}
                </h4>

                <p className="text-white/40 text-sm mb-6 line-clamp-3">
                    {event.description}
                </p>

                {event.college && (
                    <div className="mb-6 p-3 bg-white/5 rounded-xl border border-white/5 text-[11px] text-white/60 flex items-center gap-2">
                        <MapPin size={14} className="text-neon-purple" />
                        <span>Hosted at: <b className="text-white">{event.college}</b></span>
                    </div>
                )}

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <div className="flex gap-1">
                        {event.tags.map((t: string) => (
                            <span key={t} className="text-[8px] bg-white/5 px-2 py-0.5 rounded border border-white/5 uppercase text-white/30">
                                #{t}
                            </span>
                        ))}
                    </div>
                    <Link href={`/dashboard/teams?event=${event.id}`}>
                        <button className="p-2 bg-white/5 rounded-lg text-white/40 hover:text-white transition-colors group-hover:bg-cyber-light group-hover:text-cyber-dark">
                            <ArrowRight size={16} />
                        </button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
