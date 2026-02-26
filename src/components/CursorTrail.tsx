"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CursorTrail() {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    const [isPointer, setIsPointer] = useState(false);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);

            const target = e.target as HTMLElement;
            setIsPointer(
                window.getComputedStyle(target).cursor === "pointer" ||
                target.tagName === "BUTTON" ||
                target.tagName === "A"
            );
        };

        window.addEventListener("mousemove", moveCursor);
        return () => window.removeEventListener("mousemove", moveCursor);
    }, [cursorX, cursorY]);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999]">
            {/* Main Cursor Dot */}
            <motion.div
                className="w-2 h-2 bg-cyber-light rounded-full absolute mix-blend-difference"
                style={{
                    left: cursorXSpring,
                    top: cursorYSpring,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            />

            {/* Trail / Outer Circle */}
            <motion.div
                className="w-8 h-8 border border-cyber-light/50 rounded-full absolute"
                style={{
                    left: cursorXSpring,
                    top: cursorYSpring,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    scale: isPointer ? 1.5 : 1,
                    backgroundColor: isPointer ? "rgba(0, 210, 255, 0.1)" : "rgba(0, 210, 255, 0)",
                    borderWidth: isPointer ? "1px" : "2px",
                }}
                transition={{ type: "spring", damping: 20, stiffness: 300 }}
            />

            {/* Glow Bloom */}
            <motion.div
                className="w-32 h-32 bg-cyber-light/5 blur-[40px] rounded-full absolute"
                style={{
                    left: cursorXSpring,
                    top: cursorYSpring,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            />
        </div>
    );
}
