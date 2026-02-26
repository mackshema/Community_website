"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[10000] bg-[#030014] flex flex-col items-center justify-center p-6 gap-8"
                >
                    <div className="relative">
                        {/* Outer Ring */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="w-24 h-24 rounded-full border-t-2 border-b-2 border-cyber-light"
                        />
                        {/* Middle Ring */}
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-2 rounded-full border-r-2 border-l-2 border-neon-purple shadow-[0_0_15px_rgba(188,19,254,0.3)]"
                        />
                        {/* Center Point */}
                        <div className="absolute inset-0 flex items-center justify-center font-black text-cyber-light text-xs tracking-tighter">
                            A×C
                        </div>
                    </div>

                    <div className="space-y-2 text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl font-outfit font-black neon-text uppercase tracking-[0.2em]"
                        >
                            Syncing Neural Links
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.4 }}
                            transition={{ delay: 0.4 }}
                            className="text-[10px] text-white uppercase tracking-[0.5em] font-bold"
                        >
                            Initializing Platform Protocol v1.0.42
                        </motion.div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden relative">
                        <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1.8, ease: "easeInOut" }}
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyber-light to-neon-purple"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
