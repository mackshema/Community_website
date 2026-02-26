"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Mail,
    Lock,
    Chrome,
    ArrowRight,
    ShieldCheck,
    Zap,
    UserPlus
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { loginWithGoogle } = useAuth();
    const router = useRouter();

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.message || "Failed to sign in. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await loginWithGoogle();
            router.push("/dashboard");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-[#030014]">
            {/* Background Glows */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-light/10 blur-[150px] rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 blur-[150px] rounded-full" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyber-light to-neon-purple rounded-2xl flex items-center justify-center font-black text-2xl mx-auto mb-4 shadow-[0_0_20px_rgba(0,168,255,0.3)]">
                        A×C
                    </div>
                    <h1 className="text-3xl font-outfit font-black mb-2 text-white">Initialize <span className="neon-text">Protocol</span></h1>
                    <p className="text-white/40 text-sm">Secure access to the AI × Cyber intelligence platform.</p>
                </div>

                <div className="glass-card p-8 border-white/5 relative overflow-hidden">
                    {/* Progress Bar (Visual Only) */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                        <motion.div
                            className="h-full bg-gradient-to-r from-cyber-light to-neon-purple"
                            animate={{ width: loading ? "100%" : "0%" }}
                            transition={{ duration: 2, repeat: loading ? Infinity : 0 }}
                        />
                    </div>

                    <form className="space-y-6" onSubmit={handleEmailLogin}>
                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Identity Vector (Email)</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@example.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-white/10 focus:outline-none focus:border-cyber-light/50 transition-colors"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold text-white/30 mb-2 ml-1">Security Key (Password)</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-white/10 focus:outline-none focus:border-cyber-light/50 transition-colors"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center border-dashed">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full cyber-button py-4 flex items-center justify-center gap-2 group"
                        >
                            <Zap size={18} className={loading ? "animate-pulse" : ""} />
                            <span>{loading ? "Decrypting Access..." : "Execute Login"}</span>
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="my-8 flex items-center gap-4">
                        <div className="flex-1 h-px bg-white/5" />
                        <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold">Alternative Port</span>
                        <div className="flex-1 h-px bg-white/5" />
                    </div>

                    <button
                        onClick={handleGoogleLogin}
                        className="w-full py-4 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center gap-3 hover:bg-white/10 transition-colors group"
                    >
                        <Chrome size={20} className="text-white/60 group-hover:text-cyber-light transition-colors" />
                        <span className="text-sm font-bold text-white/80">Connect via Google</span>
                    </button>
                </div>

                <div className="mt-8 text-center space-y-4">
                    <p className="text-white/30 text-xs">
                        New to the matrix?{" "}
                        <Link href="/signup" className="text-cyber-light hover:underline font-bold">Request Entry</Link>
                    </p>
                    <div className="flex justify-center gap-6 text-[10px] uppercase tracking-widest text-white/10 font-bold">
                        <span className="flex items-center gap-1"><ShieldCheck size={12} /> Encrypted TLS 1.3</span>
                        <span className="flex items-center gap-1"><UserPlus size={12} /> OAuth 2.0 Compliant</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
