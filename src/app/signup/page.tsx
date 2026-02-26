"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Mail,
    Lock,
    User,
    ArrowRight,
    ShieldCheck,
    Award,
    Calendar,
    Layers,
    CheckCircle2
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

const ROLES = [
    {
        id: "member",
        title: "Member",
        desc: "Join as a student or researcher to learn and collaborate.",
        icon: <User size={20} />,
        color: "from-blue-500 to-cyan-500"
    },
    {
        id: "event-organizer",
        title: "Event Organizer",
        desc: "Host hackathons, workshops, and manage community sessions.",
        icon: <Calendar size={20} />,
        color: "from-purple-500 to-pink-500"
    },
    {
        id: "admin",
        title: "Admin",
        desc: "Oversee systems, manage users, and security protocols.",
        icon: <ShieldCheck size={20} />,
        color: "from-red-500 to-orange-500",
        note: "Requires master verification"
    }
];

export default function SignupPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "member"
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            // Create user in Firebase
            const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);

            // Here we would typically make a POST request to our API to save the user details + role in MongoDB
            // For now, we simulate success and redirect
            console.log("User created:", userCredential.user.uid, "with role:", formData.role);

            // Redirect to dashboard
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.message || "Failed to create account. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-20 px-6 relative overflow-hidden bg-[#030014] flex flex-col items-center">
            {/* Background Elements */}
            <div className="fixed inset-0 pointer-events-none -z-10">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyber-light/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neon-purple/5 blur-[120px] rounded-full" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl"
            >
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-outfit font-black mb-4"><span className="neon-text">Join</span> the Collective</h1>
                    <p className="text-white/40">Register your identity to access restricted sectors of the network.</p>
                </div>

                <div className="glass-card p-8 border-white/5">
                    <form onSubmit={handleSignup} className="space-y-8">
                        {/* Role Selection */}
                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-4 ml-1">Select Access Level (Role)</label>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {ROLES.map((role) => (
                                    <button
                                        key={role.id}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, role: role.id })}
                                        className={`p-4 rounded-2xl border transition-all text-left relative overflow-hidden group ${formData.role === role.id
                                                ? "border-cyber-light bg-cyber-light/10 ring-1 ring-cyber-light/50"
                                                : "border-white/5 bg-white/5 hover:border-white/20"
                                            }`}
                                    >
                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-4 shadow-lg`}>
                                            {role.icon}
                                        </div>
                                        <h4 className={`font-bold text-sm mb-1 ${formData.role === role.id ? "text-cyber-light" : "text-white"}`}>
                                            {role.title}
                                        </h4>
                                        <p className="text-[10px] text-white/40 leading-relaxed font-light">
                                            {role.desc}
                                        </p>
                                        {role.note && (
                                            <div className="mt-2 text-[8px] uppercase tracking-tighter text-red-400 font-bold opacity-70">
                                                * {role.note}
                                            </div>
                                        )}
                                        {formData.role === role.id && (
                                            <div className="absolute top-3 right-3 text-cyber-light">
                                                <CheckCircle2 size={16} />
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="John Doe"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="john@example.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Master Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                <input
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    placeholder="••••••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyber-light/50 transition-colors"
                                />
                            </div>
                            <p className="text-[10px] text-white/20 mt-2 px-1 italic">Use a combination of upper, lowercase, and symbols for high security.</p>
                        </div>

                        {error && (
                            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center border-dashed">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full cyber-button py-5 flex items-center justify-center gap-2 group"
                        >
                            <Layers size={20} className={loading ? "animate-spin" : ""} />
                            <span className="text-lg">{loading ? "Synchronizing Data..." : "Complete Registration"}</span>
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>

                <div className="text-center mt-12">
                    <p className="text-white/30 text-sm">
                        Already part of the network?{" "}
                        <Link href="/login" className="text-cyber-light hover:underline font-bold">Access Portal</Link>
                    </p>
                    <div className="mt-8 flex justify-center gap-10 opacity-20 filter grayscale">
                        <ShieldCheck size={40} />
                        <Award size={40} />
                        <Layers size={40} />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
