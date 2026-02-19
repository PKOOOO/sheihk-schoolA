"use client";

import { motion } from "framer-motion";
import { Lock } from "lucide-react";

interface BadgeProps {
    name: string;
    earned: boolean;
    index?: number;
}

const badgeIcons: Record<string, string> = {
    "First Steps 🎯": "🎯",
    "Hat Trick 🏆": "🏆",
    "Completionist 🌟": "🌟",
    "Quiz Master 🧠": "🧠",
    "Genius 💎": "💎",
    "Binge Learner 📺": "📺",
};

export default function Badge({ name, earned, index = 0 }: BadgeProps) {
    const emoji = badgeIcons[name] || "🏅";

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
            className={`relative flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${earned
                    ? "bg-[#8b5cf6]/10 border-[#8b5cf6]/30 glow-accent"
                    : "bg-[#13131a] border-[#2a2a3d] opacity-40"
                }`}
        >
            <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${earned
                        ? "bg-gradient-to-br from-[#8b5cf6]/20 to-[#06b6d4]/20"
                        : "bg-[#1c1c27]"
                    }`}
            >
                {earned ? emoji : <Lock size={20} className="text-[#4b5563]" />}
            </div>
            <span
                className={`text-xs font-medium text-center ${earned ? "text-white" : "text-[#4b5563]"
                    }`}
            >
                {name.replace(/\s[\u{1F000}-\u{1FFFF}]/u, "")}
            </span>
        </motion.div>
    );
}
