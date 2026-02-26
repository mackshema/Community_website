"use client";

import React, { useState } from "react";
import {
    Plus,
    Image as ImageIcon,
    Calendar,
    MapPin,
    Type,
    Tag,
    FileText,
    Save,
    Trash2,
    ChevronLeft,
    X,
    UploadCloud,
    CheckCircle2,
    Info
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const EVENT_TYPES = [
    { id: "hackathon", label: "Hackathon", color: "bg-red-500" },
    { id: "workshop", label: "Workshop", color: "bg-blue-500" },
    { id: "poster", label: "Poster Session", color: "bg-cyber-light text-cyber-dark" },
    { id: "session", label: "General Session", color: "bg-indigo-500" },
    { id: "rotation", label: "College Rotation", color: "bg-neon-purple" },
];

export default function AdminEventsPage() {
    const [isCreating, setIsCreating] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        type: "hackathon",
        date: "",
        time: "",
        location: "",
        college: "",
        points: 100,
        tags: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        alert("Mission Broadcasted to Network!");
        setIsCreating(false);
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <Link href="/dashboard/events" className="text-cyber-light text-sm flex items-center gap-1 hover:underline mb-2">
                        <ChevronLeft size={16} /> Back to Events
                    </Link>
                    <h1 className="text-4xl font-outfit font-black uppercase tracking-tighter">Command <span className="neon-text">Center</span></h1>
                    <p className="text-white/40">Network control for live missions and community broadcasts.</p>
                </div>

                {!isCreating && (
                    <button
                        onClick={() => setIsCreating(true)}
                        className="cyber-button px-8 py-4 flex items-center gap-2"
                    >
                        <Plus size={20} />
                        <span>Initialize New Mission</span>
                    </button>
                )}
            </div>

            {isCreating ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-10 relative"
                >
                    <button
                        onClick={() => setIsCreating(false)}
                        className="absolute top-6 right-6 p-2 text-white/20 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <h2 className="text-2xl font-bold font-outfit mb-8 flex items-center gap-3">
                        <Plus className="text-cyber-light" />
                        Mission Configuration
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Title & Description */}
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Mission Title</label>
                                    <div className="relative">
                                        <Type className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                        <input
                                            type="text"
                                            required
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors"
                                            placeholder="e.g. SecureFlow 2026"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Strategic Briefing (Description)</label>
                                    <div className="relative">
                                        <FileText className="absolute left-3 top-4 text-white/20" size={18} />
                                        <textarea
                                            required
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white h-32 focus:outline-none focus:border-cyber-light/50 transition-colors resize-none"
                                            placeholder="Detail the mission objectives..."
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Mission Type & Poster */}
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Mission Type</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {EVENT_TYPES.map(type => (
                                            <button
                                                key={type.id}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, type: type.id })}
                                                className={`p-3 rounded-xl border text-[10px] font-bold uppercase tracking-widest transition-all ${formData.type === type.id
                                                        ? "bg-white/10 border-cyber-light text-cyber-light shadow-[0_0_15px_rgba(0,168,255,0.2)]"
                                                        : "bg-white/5 border-white/5 text-white/40 hover:border-white/20"
                                                    }`}
                                            >
                                                {type.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Visual Asset (Poster)</label>
                                    <div className="h-32 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-white/5 hover:border-white/20 transition-all cursor-pointer group">
                                        <UploadCloud className="text-white/20 group-hover:text-cyber-light transition-colors" size={32} />
                                        <span className="text-[10px] uppercase font-bold text-white/20 group-hover:text-white transition-colors">Click to Upload JPG/PNG</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Date & Time</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="date"
                                        required
                                        className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors text-xs"
                                    />
                                    <input
                                        type="time"
                                        required
                                        className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors text-xs"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Location / Target Sector</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                    <input
                                        type="text"
                                        required
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors"
                                        placeholder="e.g. Virtual Sector A"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Associated College (Optional)</label>
                                <input
                                    type="text"
                                    value={formData.college}
                                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors"
                                    placeholder="e.g. VIT University"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-6 border-t border-white/5">
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <Tag className="text-white/20" size={18} />
                                    <input
                                        type="text"
                                        value={formData.tags}
                                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                        className="bg-transparent border-none text-white/60 focus:outline-none text-sm w-48"
                                        placeholder="Add tags (comma separated)"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Trophy className="text-yellow-500/50" size={18} />
                                    <span className="text-[10px] uppercase font-bold text-white/30">Reward:</span>
                                    <input
                                        type="number"
                                        value={formData.points}
                                        onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) })}
                                        className="bg-transparent border-none text-cyber-light font-black w-16 focus:outline-none"
                                    />
                                    <span className="text-[10px] uppercase font-bold text-white/30">XP</span>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setIsCreating(false)}
                                    className="px-8 py-3 rounded-lg text-white/40 hover:text-white transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="cyber-button px-10 py-3 flex items-center gap-2"
                                >
                                    <Save size={18} />
                                    <span>Broadcast Mission</span>
                                </button>
                            </div>
                        </div>
                    </form>
                </motion.div>
            ) : (
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-cyber-light/60 bg-cyber-light/5 p-4 rounded-xl border border-cyber-light/10 text-xs">
                        <Info size={16} />
                        <span>Sentinel Command: You are currently viewing active mission logs. Authenticate with Biometric-ID for deeper access.</span>
                    </div>

                    <div className="glass-card overflow-hidden">
                        <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center">
                            <h3 className="font-bold flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-cyber-light" />
                                Active Network Missions
                            </h3>
                        </div>
                        <div className="divide-y divide-white/5">
                            {[
                                { title: "SecureAI 2026", type: "hackathon", date: "Feb 28", status: "Active" },
                                { title: "Neural Ethics Poster", type: "poster", date: "Feb 26", status: "Upcoming" },
                                { title: "Tech City Meetup", type: "rotation", date: "Mar 05", status: "Scheduled" },
                            ].map((m, i) => (
                                <div key={i} className="p-4 hover:bg-white/5 transition-colors flex items-center justify-between group">
                                    <div className="flex items-center gap-6">
                                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-bold text-xs text-white/20">
                                            0{i + 1}
                                        </div>
                                        <div>
                                            <div className="font-bold text-lg group-hover:text-cyber-light transition-colors">{m.title}</div>
                                            <div className="text-[10px] uppercase tracking-widest text-white/30 font-bold">{m.type} • {m.date}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-[10px] uppercase font-black text-green-500/60">{m.status}</span>
                                        <div className="flex gap-2">
                                            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/30 hover:text-white">
                                                <Save size={16} />
                                            </button>
                                            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/30 hover:text-red-400">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
