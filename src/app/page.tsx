"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Brain, Zap, Users, Lock, ChevronDown } from "lucide-react";

// Dynamic import for 3D components to avoid SSR issues
const Hero3D = dynamic(() => import("@/components/Hero3D"), {
    ssr: false,
    loading: () => <div className="h-screen w-full flex items-center justify-center bg-background-dark">
        <div className="animate-pulse text-cyber-light font-outfit text-2xl">Initializing Neural Network...</div>
    </div>
});

export default function Home() {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
    const y = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    return (
        <main className="relative min-h-screen">
            {/* 3D Background - Fixed as we scroll */}
            <div className="fixed inset-0 w-full h-full -z-20">
                <Hero3D />
            </div>

            {/* Hero Section Overlay */}
            <section className="h-screen w-full relative flex items-center justify-center overflow-hidden">
                <motion.div
                    style={{ opacity, scale, y }}
                    className="z-10 text-center p-6 mt-[-10vh]"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="inline-block px-4 py-1 rounded-full border border-cyber-light/30 bg-cyber-light/5 text-cyber-light text-xs font-bold tracking-[0.2em] mb-6 uppercase"
                    >
                        Evolution of Intelligence & Defense
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="text-6xl md:text-9xl font-outfit font-black mb-6 leading-tight"
                    >
                        <span className="neon-text">AI × CYBER</span>
                        <br />
                        <span className="text-white/90">COMMUNITY</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="text-xl md:text-2xl text-white/50 max-w-3xl mx-auto font-light tracking-wide mb-10 leading-relaxed"
                    >
                        A high-performance interactive space for student researchers,
                        security analysts, and AI developers.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                        className="flex gap-6 justify-center"
                    >
                        <Link href="/signup">
                            <button className="cyber-button text-lg px-8 py-4">
                                Enter Platform
                            </button>
                        </Link>
                        <Link href="/login">
                            <button className="px-8 py-4 rounded-lg font-bold border border-white/20 hover:bg-white/5 transition-all text-lg backdrop-blur-sm">
                                Login Access
                            </button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] uppercase tracking-widest">Scroll to Explore</span>
                    <ChevronDown size={20} />
                </motion.div>
            </section>

            {/* About Section */}
            <section className="py-24 px-6 relative z-10 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <h2 className="text-4xl md:text-6xl font-outfit font-black leading-tight">
                                Securing the <span className="neon-text">Singularity.</span>
                            </h2>
                            <p className="text-white/50 text-xl leading-relaxed font-light">
                                We are a collective of researchers and engineers dedicated to harmonizing artificial intelligence with advanced digital defense. Our community spans across global nodes, providing a sanctuary for innovation and security.
                            </p>
                            <div className="flex gap-4">
                                <Link href="/signup">
                                    <button className="px-6 py-3 rounded-xl border border-cyber-light/30 text-cyber-light font-bold hover:bg-cyber-light/10 transition-all uppercase tracking-widest text-xs">
                                        Our Manifesto
                                    </button>
                                </Link>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-2 gap-4">
                            <AboutCard title="Neural Audit" value="2.4k" desc="Identified AI Vulnerabilities" />
                            <AboutCard title="Defense Matrix" value="99.9%" desc="Success Rate in Mitigations" />
                            <AboutCard title="Global Nodes" value="42" desc="Active Research Hubs" />
                            <AboutCard title="Member IQ" value="138" desc="Average Technical Score" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Section */}
            <section className="py-32 px-6 relative z-10 bg-gradient-to-b from-transparent via-background-dark/80 to-background-dark">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-24"
                    >
                        <h2 className="text-4xl md:text-6xl font-outfit font-bold mb-6 italic">Tactical <span className="neon-text">Capabilities</span></h2>
                        <p className="text-white/40 max-w-2xl mx-auto text-lg lowercase tracking-tighter">
                            explore specialized tracks designed to bridge the gap between artificial intelligence and cybersecurity.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Brain className="text-cyber-light" size={32} />}
                            title="Neural Intelligence"
                            description="Learn to build and exploit machine learning models. Practical focus on neural network security and adversarial AI."
                        />
                        <FeatureCard
                            icon={<Shield className="text-neon-purple" size={32} />}
                            title="Cyber Defense"
                            description="Master advanced penetration testing, ZTA implementation, and real-time threat detection systems."
                        />
                        <FeatureCard
                            icon={<Users className="text-cyber-light" size={32} />}
                            title="Collaborative Teams"
                            description="Join cross-functional teams for global hackathons. Scale your projects with the collective IQ of the community."
                        />
                        <FeatureCard
                            icon={<Lock className="text-red-500" size={32} />}
                            title="Secure Protocols"
                            description="Deep dive into cryptography, blockchain security, and quantum-resistant algorithms."
                        />
                        <FeatureCard
                            icon={<Zap className="text-yellow-500" size={32} />}
                            title="Rapid Prototyping"
                            description="From idea to deployment in weeks. Access community resources and cloud GPU clusters for your research."
                        />
                        <FeatureCard
                            icon={<ChevronDown className="text-white/40" size={32} />}
                            title="And More..."
                            description="Workshops, poster presentations, student rotations, and continuous learning modules updated daily."
                        />
                    </div>
                </div>
            </section>

            {/* Live Events Timeline */}
            <section className="py-24 px-6 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-outfit font-black mb-4 uppercase tracking-tighter">Community <span className="neon-text">Timeline</span></h2>
                        <p className="text-white/40 text-sm italic">Active and upcoming sector rotations.</p>
                    </div>

                    <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/5 before:to-transparent">
                        <TimelineItem
                            date="MAR 12"
                            title="SecureAI Genesis Hackathon"
                            desc="The flagship 48-hour sprint for building ethical AI filters."
                            active
                        />
                        <TimelineItem
                            date="APR 05"
                            title="Quantum Security Briefing"
                            desc="Global workshop on post-quantum cryptographic standards."
                        />
                        <TimelineItem
                            date="MAY 20"
                            title="Global Node Expansion"
                            desc="Activation of Sector 8 urban intelligence centers."
                        />
                        <TimelineItem
                            date="JUN 15"
                            title="Neural Ethics Summit"
                            desc="Annual research poster presentation and awards ceremony."
                        />
                    </div>
                </div>
            </section>

            {/* Stats Section with Glassmorphism */}
            <section className="py-24 px-6 relative z-10">
                <div className="max-w-5xl mx-auto glass-card p-12 md:p-20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyber-light/20 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center relative z-10">
                        <StatItem value="5,000+" label="Active Sentinels" />
                        <StatItem value="150+" label="Global Events" />
                        <StatItem value="42PB+" label="Analyzed Data" />
                        <StatItem value="99.9%" label="Uptime Shield" />
                    </div>
                </div>
            </section>

            {/* Join Now Footer Section */}
            <section className="py-32 px-6 text-center z-10 relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto"
                >
                    <h2 className="text-5xl md:text-7xl font-outfit font-black mb-8 uppercase">Initialize <span className="neon-text">Membership?</span></h2>
                    <p className="text-white/50 text-xl mb-12 italic font-light">The digital intelligence space is waiting for your unique perspective. Join the network today.</p>
                    <Link href="/signup">
                        <button className="cyber-button text-xl px-12 py-5 shadow-[0_0_30px_rgba(157,0,255,0.4)]">
                            JOIN NOW
                        </button>
                    </Link>
                </motion.div>
            </section>

            <footer className="py-10 border-t border-white/10 text-center text-white/20 text-xs tracking-widest uppercase">
                © 2026 AI × Cyber Security Community // Protocol v1.0.42
            </footer>
        </main>
    );
}

function AboutCard({ title, value, desc }: { title: string; value: string; desc: string }) {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="glass-card p-6 border-white/5 flex flex-col items-center text-center"
        >
            <div className="text-[10px] text-white/30 font-black uppercase tracking-[0.2em] mb-2">{title}</div>
            <div className="text-3xl font-black neon-text mb-2 font-outfit">{value}</div>
            <p className="text-[10px] text-white/40 leading-tight uppercase font-bold">{desc}</p>
        </motion.div>
    );
}

function TimelineItem({ date, title, desc, active }: { date: string; title: string; desc: string; active?: boolean }) {
    return (
        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Dot */}
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-white/10 glass-card text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ${active ? 'bg-cyber-light text-cyber-dark shadow-[0_0_15px_rgba(0,168,255,0.4)]' : 'bg-white/5'}`}>
                <Zap size={14} className={active ? 'animate-pulse' : ''} />
            </div>
            {/* Content */}
            <div className="w-[calc(100%-4rem)] md:w-[45%] glass-card p-6 hover:border-cyber-light/30 transition-all border-white/5">
                <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className={`font-black text-xs uppercase tracking-widest ${active ? 'text-cyber-light' : 'text-white/30'}`}>{date}</div>
                </div>
                <div className="text-white font-black font-outfit text-lg">{title}</div>
                <p className="text-white/40 text-xs mt-2 italic leading-relaxed">{desc}</p>
            </div>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="glass-card p-8 group cursor-pointer border-white/5 hover:border-white/20 transition-all duration-500"
        >
            <div className="mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                {icon}
            </div>
            <h3 className="text-2xl font-bold font-outfit mb-4 text-white group-hover:text-cyber-light transition-colors uppercase tracking-tighter">{title}</h3>
            <p className="text-white/40 leading-relaxed line-clamp-3 text-sm font-light">
                {description}
            </p>
        </motion.div>
    );
}

function StatItem({ value, label }: { value: string, label: string }) {
    return (
        <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-outfit font-black neon-text">{value}</div>
            <div className="text-[10px] md:text-sm uppercase tracking-[0.3em] text-white/30 font-bold">{label}</div>
        </div>
    );
}
