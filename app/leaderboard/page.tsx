"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { Trophy, Crown, Medal, Star, Sparkles, TrendingUp } from "lucide-react";

interface LeaderboardUser {
    id: string;
    userId: string;
    userName: string;
    userImage: string | null;
    totalScore: number;
    coursesCompleted: number;
    badgesEarned: number;
    aiTitle: string | null;
}

const rankIcons = [
    <Crown key="1" size={22} className="text-[#fbbf24]" />,
    <Medal key="2" size={22} className="text-[#9ca3af]" />,
    <Medal key="3" size={22} className="text-[#cd7f32]" />,
];

export default function LeaderboardPage() {
    const { user } = useUser();
    const [entries, setEntries] = useState<LeaderboardUser[]>([]);
    const [aiMessage, setAiMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch("/api/leaderboard");
                const data = await res.json();
                setEntries(data.entries || []);
                setAiMessage(data.aiMessage || "");
            } catch {
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-[#8b5cf6] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10"
                >
                    <h1 className="text-4xl font-bold text-white mb-3 flex items-center gap-3">
                        <Trophy className="text-[#8b5cf6]" size={36} />
                        Leaderboard
                    </h1>
                    <p className="text-[#6b7280] text-lg">
                        Top learners competing for glory
                    </p>
                </motion.div>

                {/* AI Motivational Message */}
                {aiMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 p-5 rounded-2xl"
                        style={{
                            background:
                                "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(6,182,212,0.08))",
                            border: "1px solid rgba(139,92,246,0.2)",
                        }}
                    >
                        <div className="flex items-start gap-3">
                            <Sparkles size={20} className="text-[#8b5cf6] mt-0.5 shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-[#8b5cf6] mb-1">
                                    AI Insight
                                </p>
                                <p className="text-sm text-[#9ca3af] leading-relaxed">
                                    {aiMessage}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Leaderboard Table */}
                <div className="space-y-3">
                    {entries.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20"
                        >
                            <TrendingUp size={48} className="mx-auto text-[#2a2a3d] mb-4" />
                            <h3 className="text-lg font-medium text-white mb-2">
                                No entries yet
                            </h3>
                            <p className="text-[#6b7280]">
                                Complete courses and quizzes to appear on the leaderboard!
                            </p>
                        </motion.div>
                    ) : (
                        entries.map((entry, i) => {
                            const isCurrentUser = user?.id === entry.userId;
                            return (
                                <motion.div
                                    key={entry.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isCurrentUser
                                            ? "bg-[#8b5cf6]/10 border-[#8b5cf6]/30"
                                            : "bg-[#13131a] border-[#2a2a3d]"
                                        } ${i < 3 ? "shadow-lg" : ""}`}
                                >
                                    {/* Rank */}
                                    <div className="w-10 text-center shrink-0">
                                        {i < 3 ? (
                                            rankIcons[i]
                                        ) : (
                                            <span className="text-lg font-bold text-[#6b7280]">
                                                {i + 1}
                                            </span>
                                        )}
                                    </div>

                                    {/* Avatar */}
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center overflow-hidden shrink-0">
                                        {entry.userImage ? (
                                            <img
                                                src={entry.userImage}
                                                alt={entry.userName}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <span className="text-sm font-bold text-white">
                                                {entry.userName.charAt(0).toUpperCase()}
                                            </span>
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-sm font-semibold text-white truncate">
                                                {entry.userName}
                                                {isCurrentUser && (
                                                    <span className="text-[#8b5cf6] text-xs ml-2">
                                                        (You)
                                                    </span>
                                                )}
                                            </h3>
                                        </div>
                                        {entry.aiTitle && (
                                            <p className="text-xs text-[#6b7280] truncate">
                                                {entry.aiTitle}
                                            </p>
                                        )}
                                    </div>

                                    {/* Stats */}
                                    <div className="flex items-center gap-4 text-sm shrink-0">
                                        <div className="text-center hidden sm:block">
                                            <div className="text-white font-bold">
                                                {entry.coursesCompleted}
                                            </div>
                                            <div className="text-xs text-[#6b7280]">Courses</div>
                                        </div>
                                        <div className="text-center hidden sm:block">
                                            <div className="text-white font-bold">
                                                {entry.badgesEarned}
                                            </div>
                                            <div className="text-xs text-[#6b7280]">Badges</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-lg font-bold gradient-text">
                                                {entry.totalScore}
                                            </div>
                                            <div className="text-xs text-[#6b7280]">Score</div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}
