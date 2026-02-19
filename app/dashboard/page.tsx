"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import {
    BookOpen,
    Trophy,
    Target,
    TrendingUp,
    Award,
} from "lucide-react";
import ProgressRing from "@/components/progress-ring";
import BadgeComponent from "@/components/badge";
import { courses } from "@/lib/courses";

interface ProgressData {
    totalCourses: number;
    completedCourses: number;
    completionPercent: number;
    totalScore: number;
    progress: Array<{
        courseId: string;
        videoWatched: boolean;
        notesRead: boolean;
        quizCompleted: boolean;
        quizScore: number | null;
        completedAt: string | null;
    }>;
}

interface BadgeData {
    badgeType: string;
    badgeName: string;
    earnedAt: string;
}

const allBadges = [
    "First Steps 🎯",
    "Hat Trick 🏆",
    "Completionist 🌟",
    "Quiz Master 🧠",
    "Genius 💎",
    "Binge Learner 📺",
];

export default function DashboardPage() {
    const { user } = useUser();
    const [data, setData] = useState<ProgressData | null>(null);
    const [badges, setBadges] = useState<BadgeData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const [progressRes, badgesRes] = await Promise.all([
                    fetch("/api/progress/overview"),
                    fetch("/api/badges"),
                ]);
                const progressData = await progressRes.json();
                const badgesData = await badgesRes.json();
                setData(progressData);
                setBadges(badgesData.badges || []);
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

    const earnedBadgeNames = badges.map((b) => b.badgeName);

    const statCards = [
        {
            label: "Courses Completed",
            value: data?.completedCourses || 0,
            total: data?.totalCourses || 6,
            icon: BookOpen,
            color: "#8b5cf6",
        },
        {
            label: "Total Score",
            value: data?.totalScore || 0,
            icon: Target,
            color: "#06b6d4",
        },
        {
            label: "Badges Earned",
            value: badges.length,
            total: allBadges.length,
            icon: Award,
            color: "#f59e0b",
        },
        {
            label: "Overall Progress",
            value: `${data?.completionPercent || 0}%`,
            icon: TrendingUp,
            color: "#10b981",
        },
    ];

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10"
                >
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Welcome back,{" "}
                        <span className="gradient-text">
                            {user?.firstName || "Learner"}
                        </span>
                    </h1>
                    <p className="text-[#6b7280] text-lg">
                        Here&apos;s your learning journey at a glance
                    </p>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                    {statCards.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className="bg-[#13131a] border border-[#2a2a3d] rounded-2xl p-5 card-hover"
                        >
                            <stat.icon size={22} style={{ color: stat.color }} className="mb-3" />
                            <div className="text-2xl font-bold text-white mb-1">
                                {stat.value}
                                {stat.total !== undefined && (
                                    <span className="text-sm text-[#6b7280] font-normal">
                                        /{stat.total}
                                    </span>
                                )}
                            </div>
                            <div className="text-sm text-[#6b7280]">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-[1fr_300px] gap-8">
                    {/* Course Progress */}
                    <div>
                        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                            <Trophy size={20} className="text-[#8b5cf6]" />
                            Course Progress
                        </h2>
                        <div className="space-y-3">
                            {courses.map((course, i) => {
                                const p = data?.progress?.find(
                                    (pr) => pr.courseId === course.id
                                );
                                let pct = 0;
                                if (p) {
                                    if (p.videoWatched) pct += 33;
                                    if (p.notesRead) pct += 33;
                                    if (p.quizCompleted) pct += 34;
                                }

                                return (
                                    <motion.div
                                        key={course.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="bg-[#13131a] border border-[#2a2a3d] rounded-xl p-4 flex items-center gap-4"
                                    >
                                        <img
                                            src={course.thumbnail}
                                            alt={course.title}
                                            className="w-16 h-12 rounded-lg object-cover"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-medium text-white truncate">
                                                {course.title}
                                            </h4>
                                            <div className="flex items-center gap-3 mt-2">
                                                <div className="flex-1 progress-bar">
                                                    <div
                                                        className="progress-bar-fill"
                                                        style={{ width: `${pct}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs text-[#6b7280] w-10 text-right">
                                                    {pct}%
                                                </span>
                                            </div>
                                        </div>
                                        {p?.quizScore !== undefined && p.quizScore !== null && (
                                            <div className="text-sm font-medium text-[#8b5cf6]">
                                                {p.quizScore}pts
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Badges */}
                    <div>
                        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                            <Award size={20} className="text-[#f59e0b]" />
                            Badges
                        </h2>
                        <div className="grid grid-cols-2 gap-3">
                            {allBadges.map((badge, i) => (
                                <BadgeComponent
                                    key={badge}
                                    name={badge}
                                    earned={earnedBadgeNames.includes(badge)}
                                    index={i}
                                />
                            ))}
                        </div>

                        {/* Overall Ring */}
                        <div className="mt-8 bg-[#13131a] border border-[#2a2a3d] rounded-2xl p-6 text-center">
                            <ProgressRing
                                percent={data?.completionPercent || 0}
                                label="Overall"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
