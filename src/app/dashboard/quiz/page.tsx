"use client";

import React, { useState, useEffect } from "react";
import {
    BrainCircuit,
    Timer,
    CheckCircle2,
    XCircle,
    ArrowRight,
    ChevronRight,
    Trophy,
    Zap,
    Shield,
    Brain,
    AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

const QUIZZES = [
    {
        id: "1",
        title: "Neural Architecture Basics",
        type: "AI",
        difficulty: "Beginner",
        questions: 10,
        points: 150,
        time: 600,
        description: "Evaluate your understanding of fundamental neural network layers and activations."
    },
    {
        id: "2",
        title: "Zero-Day Exploitation Hub",
        type: "Cyber",
        difficulty: "Advanced",
        questions: 15,
        points: 450,
        time: 900,
        description: "Test your knowledge on modern binary exploitation and memory safety mitigation."
    },
    {
        id: "3",
        title: "Adversarial Machine Learning",
        type: "Mixed",
        difficulty: "Elite",
        questions: 20,
        points: 1000,
        time: 1200,
        description: "The ultimate challenge at the intersection of AI and Security. Extreme precision required."
    }
];

export default function IQTestPage() {
    const { user: fbUser } = useAuth();
    const [activeQuiz, setActiveQuiz] = useState<any>(null);
    const [currentStep, setCurrentStep] = useState(0); // 0: Browse, 1: Intro, 2: Active, 3: Success

    const handleConfirm = async () => {
        if (fbUser && activeQuiz) {
            try {
                await fetch("/api/user/points", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        firebaseId: fbUser.uid,
                        points: activeQuiz.points,
                        type: activeQuiz.type
                    })
                });
            } catch (err) {
                console.error("Failed to award points:", err);
            }
        }
        setCurrentStep(3);
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-outfit font-black mb-2 flex items-center gap-3">
                        <BrainCircuit className="text-cyber-light" />
                        IQ <span className="neon-text">Evaluator</span>
                    </h1>
                    <p className="text-white/50 text-sm">Measure your technical dominance and unlock special sector access.</p>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {currentStep === 0 && (
                    <motion.div
                        key="browse"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        {QUIZZES.map((quiz) => (
                            <div
                                key={quiz.id}
                                className="glass-card p-8 group hover:border-cyber-light/30 transition-all flex flex-col"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${quiz.type === 'AI' ? 'text-blue-400' : quiz.type === 'Cyber' ? 'text-neon-purple' : 'text-cyber-light'}`}>
                                        {quiz.type === 'AI' ? <Brain size={24} /> : quiz.type === 'Cyber' ? <Shield size={24} /> : <Zap size={24} />}
                                    </div>
                                    <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[9px] font-black uppercase tracking-widest text-white/30">
                                        {quiz.difficulty}
                                    </span>
                                </div>

                                <h3 className="text-2xl font-black font-outfit mb-3 group-hover:text-white transition-colors">{quiz.title}</h3>
                                <p className="text-white/40 text-sm italic mb-8 flex-1">"{quiz.description}"</p>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
                                        <div className="text-sm font-black text-white">{quiz.questions}</div>
                                        <div className="text-[8px] font-bold uppercase text-white/20">Questions</div>
                                    </div>
                                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
                                        <div className="text-sm font-black text-cyber-light">{quiz.points}</div>
                                        <div className="text-[8px] font-bold uppercase text-white/20">XP Potential</div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => { setActiveQuiz(quiz); setCurrentStep(1); }}
                                    className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-3 font-black uppercase tracking-widest text-xs hover:bg-cyber-light hover:text-cyber-dark hover:border-cyber-light transition-all group/btn"
                                >
                                    <span>Initialize Test</span>
                                    <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        ))}
                    </motion.div>
                )}

                {currentStep === 1 && activeQuiz && (
                    <motion.div
                        key="intro"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="max-w-2xl mx-auto glass-card p-12 space-y-8 text-center"
                    >
                        <div className="w-20 h-20 rounded-full bg-cyber-light/10 border border-cyber-light/30 flex items-center justify-center mx-auto text-cyber-light">
                            <AlertCircle size={40} />
                        </div>

                        <div>
                            <h2 className="text-3xl font-black font-outfit uppercase tracking-tighter mb-2">Pre-Submission Briefing</h2>
                            <p className="text-white/40 italic">You are about to enter a high-stakes assessment zone.</p>
                        </div>

                        <div className="bg-white/5 p-6 rounded-2xl space-y-4 text-left border border-white/10">
                            <div className="flex items-start gap-4 text-sm text-white/60 leading-relaxed">
                                <div className="w-1.5 h-1.5 rounded-full bg-cyber-light mt-1.5 shrink-0" />
                                Once initialized, the countdown timer cannot be paused.
                            </div>
                            <div className="flex items-start gap-4 text-sm text-white/60 leading-relaxed">
                                <div className="w-1.5 h-1.5 rounded-full bg-cyber-light mt-1.5 shrink-0" />
                                Each question has a calculated complexity weight.
                            </div>
                            <div className="flex items-start gap-4 text-sm text-white/60 leading-relaxed">
                                <div className="w-1.5 h-1.5 rounded-full bg-cyber-light mt-1.5 shrink-0" />
                                Precision and speed are both factored into your final IQ score.
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button
                                onClick={() => setCurrentStep(0)}
                                className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
                            >
                                Abort Sequence
                            </button>
                            <button
                                onClick={() => setCurrentStep(2)}
                                className="flex-1 py-4 bg-cyber-light text-cyber-dark rounded-2xl font-black uppercase tracking-widest text-xs hover:shadow-[0_0_30px_rgba(0,168,255,0.4)] transition-all"
                            >
                                Execute Authorization
                            </button>
                        </div>
                    </motion.div>
                )}

                {currentStep === 2 && (
                    <motion.div
                        key="active"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="max-w-3xl mx-auto space-y-8"
                    >
                        {/* Progress & Timer */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-background-dark border border-white/10 flex items-center justify-center text-cyber-light font-black">
                                    01
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/30">Current Node</div>
                                    <div className="text-sm font-bold text-white">Input Layer Identification</div>
                                </div>
                            </div>

                            <div className="px-6 py-3 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center gap-3 text-red-500">
                                <Timer size={18} />
                                <span className="font-black font-outfit text-xl tabular-nums">14:59</span>
                            </div>
                        </div>

                        {/* Question Card */}
                        <div className="glass-card p-12 space-y-8">
                            <h3 className="text-2xl font-bold font-outfit leading-tight">
                                Given a standard Convolutional Neural Network (CNN), which activation function is most likely to suffer from the "Dying Neuron" problem during backpropagation?
                            </h3>

                            <div className="space-y-4">
                                {["Sigmoid", "ReLU", "Leaky ReLU", "Tanh"].map((opt, i) => (
                                    <button
                                        key={i}
                                        className="w-full p-6 bg-white/5 border border-white/5 rounded-2xl text-left hover:bg-white/10 hover:border-cyber-light/40 transition-all flex items-center justify-between group"
                                    >
                                        <div className="flex items-center gap-6">
                                            <div className="w-10 h-10 rounded-lg bg-background-dark border border-white/10 flex items-center justify-center font-bold text-white group-hover:text-cyber-light transition-colors">
                                                {String.fromCharCode(65 + i)}
                                            </div>
                                            <span className="font-bold text-lg text-white/70 group-hover:text-white transition-colors">{opt}</span>
                                        </div>
                                        <div className="w-6 h-6 rounded-full border border-white/10 group-hover:border-cyber-light group-hover:bg-cyber-light/10 transition-all" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-between items-center">
                            <div className="text-white/20 text-xs font-bold uppercase tracking-widest">
                                Synchronizing with global response database...
                            </div>
                            <button
                                onClick={handleConfirm}
                                className="cyber-button px-10 py-4 flex items-center gap-2"
                            >
                                <span>Confirm Sequence</span>
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </motion.div>
                )}

                {currentStep === 3 && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-2xl mx-auto glass-card p-12 text-center space-y-12 relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-light to-transparent" />

                        <div className="space-y-4">
                            <div className="w-24 h-24 rounded-full bg-cyber-light/10 border border-cyber-light/30 flex items-center justify-center mx-auto text-cyber-light">
                                <Trophy size={48} />
                            </div>
                            <h2 className="text-4xl font-black font-outfit uppercase tracking-tighter">Assessment Finalized</h2>
                            <p className="text-white/40 italic">Global ranking synchronization in progress...</p>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-8 bg-white/5 rounded-3xl border border-white/5">
                                <div className="text-5xl font-black font-outfit text-white mb-2">142</div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-cyber-light">Calculated IQ</div>
                            </div>
                            <div className="p-8 bg-white/5 rounded-3xl border border-white/5">
                                <div className="text-5xl font-black font-outfit text-white mb-2">+450</div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-neon-purple">XP Awarded</div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center gap-4 text-green-500 text-sm">
                                <CheckCircle2 size={24} />
                                <div className="text-left">
                                    <div className="font-bold uppercase tracking-widest text-[10px]">Security Clearance Unlocked</div>
                                    <div className="opacity-80">Access to Sector 7 datasets is now authorized.</div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => setCurrentStep(0)}
                            className="cyber-button w-full py-5"
                        >
                            Return to Command Center
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
