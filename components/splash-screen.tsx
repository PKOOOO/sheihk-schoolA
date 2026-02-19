"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LETTERS = "CONTOS10".split("");

function Particle({ index }: { index: number }) {
    const angle = (index / 20) * Math.PI * 2;
    const distance = 100 + Math.random() * 200;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    const size = 3 + Math.random() * 6;
    const colors = ["#8b5cf6", "#06b6d4", "#f43f5e", "#10b981", "#f59e0b"];
    const color = colors[index % colors.length];

    return (
        <motion.div
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{ x: tx, y: ty, scale: 0, opacity: 0 }}
            transition={{ duration: 0.8 + Math.random() * 0.6, delay: 1.2, ease: "easeOut" }}
            style={{
                position: "absolute",
                width: size,
                height: size,
                borderRadius: "50%",
                background: color,
                boxShadow: `0 0 ${size * 2}px ${color}`,
            }}
        />
    );
}

export default function SplashScreen() {
    const [show, setShow] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setShow(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        position: "fixed",
                        inset: 0,
                        zIndex: 9999,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#0a0a0f",
                        overflow: "hidden",
                    }}
                >
                    {/* Radial burst */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0.6 }}
                        animate={{ scale: 4, opacity: 0 }}
                        transition={{ duration: 1.5, delay: 1.0, ease: "easeOut" }}
                        style={{
                            position: "absolute",
                            width: 200,
                            height: 200,
                            borderRadius: "50%",
                            background:
                                "radial-gradient(circle, rgba(139,92,246,0.4) 0%, rgba(6,182,212,0.2) 40%, transparent 70%)",
                        }}
                    />

                    {/* Particles */}
                    <div style={{ position: "absolute" }}>
                        {Array.from({ length: 30 }).map((_, i) => (
                            <Particle key={i} index={i} />
                        ))}
                    </div>

                    {/* Letters */}
                    <div style={{ display: "flex", gap: "4px", position: "relative" }}>
                        {LETTERS.map((letter, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, scale: 0, rotate: -180, filter: "blur(20px)" }}
                                animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.08,
                                    type: "spring",
                                    stiffness: 200,
                                    damping: 15,
                                }}
                                style={{
                                    fontSize: "clamp(3rem, 10vw, 6rem)",
                                    fontWeight: 900,
                                    background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    textShadow: "none",
                                    filter: "drop-shadow(0 0 30px rgba(139,92,246,0.5))",
                                }}
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </div>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.6 }}
                        style={{
                            position: "absolute",
                            bottom: "35%",
                            fontSize: "clamp(0.9rem, 2vw, 1.3rem)",
                            color: "#6b7280",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            fontWeight: 500,
                        }}
                    >
                        Learn · Grow · Compete
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
