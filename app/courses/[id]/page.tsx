"use client";

import { useState, useEffect, use } from "react";
import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import {
    Play,
    FileText,
    HelpCircle,
    CheckCircle,
    ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import Quiz from "@/components/quiz";
import ProgressRing from "@/components/progress-ring";
import { getCourseById } from "@/lib/courses";

type Tab = "video" | "notes" | "quiz";

export default function CourseDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);
    const { user } = useUser();
    const course = getCourseById(id);
    const [activeTab, setActiveTab] = useState<Tab>("video");
    const [progress, setProgress] = useState({
        videoWatched: false,
        notesRead: false,
        quizCompleted: false,
        quizScore: 0,
    });
    const [completionPercent, setCompletionPercent] = useState(0);

    useEffect(() => {
        if (user && course) {
            fetch(`/api/progress?courseId=${course.id}`)
                .then((r) => r.json())
                .then((data) => {
                    if (data.progress) {
                        setProgress({
                            videoWatched: data.progress.videoWatched,
                            notesRead: data.progress.notesRead,
                            quizCompleted: data.progress.quizCompleted,
                            quizScore: data.progress.quizScore || 0,
                        });
                    }
                    setCompletionPercent(data.completionPercent || 0);
                })
                .catch(() => { });
        }
    }, [user, course]);

    if (!course) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-[#6b7280]">Course not found.</p>
            </div>
        );
    }

    const tabs: { id: Tab; label: string; icon: React.ElementType; done: boolean }[] = [
        { id: "video", label: "Video", icon: Play, done: progress.videoWatched },
        { id: "notes", label: "Notes", icon: FileText, done: progress.notesRead },
        { id: "quiz", label: "Quiz", icon: HelpCircle, done: progress.quizCompleted },
    ];

    async function trackProgress(type: "video" | "notes") {
        try {
            await fetch("/api/progress", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ courseId: course!.id, type }),
            });
            setProgress((p) => ({
                ...p,
                [type === "video" ? "videoWatched" : "notesRead"]: true,
            }));
            setCompletionPercent((prev) => Math.min(prev + 33, 100));
        } catch { }
    }

    async function handleQuizComplete(score: number) {
        try {
            await fetch("/api/progress", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ courseId: course!.id, type: "quiz", score }),
            });
            setProgress((p) => ({
                ...p,
                quizCompleted: true,
                quizScore: score,
            }));
            setCompletionPercent((prev) => Math.min(prev + 34, 100));
        } catch { }
    }

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-6xl mx-auto px-6">
                {/* Back */}
                <Link
                    href="/courses"
                    className="inline-flex items-center gap-2 text-[#6b7280] hover:text-white transition-colors mb-8 no-underline"
                >
                    <ArrowLeft size={16} /> Back to Courses
                </Link>

                <div className="grid lg:grid-cols-[1fr_280px] gap-8">
                    {/* Main Content */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <h1 className="text-3xl font-bold text-white mb-3">
                                {course.title}
                            </h1>
                            <p className="text-[#6b7280] mb-6">{course.description}</p>

                            {/* Tabs */}
                            <div className="flex gap-2 mb-8">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id
                                            ? "tab-active"
                                            : "bg-[#13131a] text-[#6b7280] border border-[#2a2a3d] hover:text-white"
                                            }`}
                                    >
                                        <tab.icon size={16} />
                                        {tab.label}
                                        {tab.done && (
                                            <CheckCircle size={14} className="text-[#10b981]" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </motion.div>

                        {/* Tab Content */}
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="bg-[#13131a] border border-[#2a2a3d] rounded-2xl p-6"
                        >
                            {activeTab === "video" && (
                                <div>
                                    <div className="aspect-video rounded-xl overflow-hidden bg-black mb-4">
                                        <iframe
                                            src={`https://www.youtube.com/embed/${course.videoUrl.split("v=")[1]?.split("&")[0] || ""}`}
                                            width="100%"
                                            height="100%"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                            className="border-0"
                                            onLoad={() => {
                                                if (!progress.videoWatched) trackProgress("video");
                                            }}
                                        />
                                    </div>
                                    {!progress.videoWatched && (
                                        <button
                                            onClick={() => trackProgress("video")}
                                            className="btn-secondary text-sm"
                                        >
                                            Mark as Watched
                                        </button>
                                    )}
                                </div>
                            )}

                            {activeTab === "notes" && (
                                <div>
                                    <div className="prose prose-invert max-w-none">
                                        {course.notes.split("\n").map((line, i) => {
                                            if (line.startsWith("### "))
                                                return (
                                                    <h4 key={i} className="text-lg font-semibold text-white mt-6 mb-2">
                                                        {line.slice(4)}
                                                    </h4>
                                                );
                                            if (line.startsWith("## "))
                                                return (
                                                    <h3 key={i} className="text-xl font-bold text-white mt-8 mb-3">
                                                        {line.slice(3)}
                                                    </h3>
                                                );
                                            if (line.startsWith("# "))
                                                return (
                                                    <h2 key={i} className="text-2xl font-bold gradient-text mt-6 mb-4">
                                                        {line.slice(2)}
                                                    </h2>
                                                );
                                            if (line.startsWith("- "))
                                                return (
                                                    <li key={i} className="text-[#9ca3af] ml-4 mb-1">
                                                        {line.slice(2).replace(/\*\*(.*?)\*\*/g, "$1")}
                                                    </li>
                                                );
                                            if (line.trim() === "") return <br key={i} />;
                                            return (
                                                <p key={i} className="text-[#9ca3af] mb-2 leading-relaxed">
                                                    {line}
                                                </p>
                                            );
                                        })}
                                    </div>
                                    {!progress.notesRead && (
                                        <button
                                            onClick={() => trackProgress("notes")}
                                            className="btn-secondary text-sm mt-6"
                                        >
                                            Mark as Read
                                        </button>
                                    )}
                                </div>
                            )}

                            {activeTab === "quiz" && (
                                <Quiz
                                    quiz={course.quiz}
                                    courseId={course.id}
                                    onComplete={handleQuizComplete}
                                />
                            )}
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-[#13131a] border border-[#2a2a3d] rounded-2xl p-6 text-center">
                            <ProgressRing percent={completionPercent} label="Completion" />
                        </div>

                        <div className="bg-[#13131a] border border-[#2a2a3d] rounded-2xl p-6">
                            <h3 className="text-sm font-semibold text-white mb-4">
                                Course Info
                            </h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-[#6b7280]">Difficulty</span>
                                    <span
                                        className="font-medium"
                                        style={{
                                            color:
                                                course.difficulty === "Beginner"
                                                    ? "#10b981"
                                                    : course.difficulty === "Intermediate"
                                                        ? "#f59e0b"
                                                        : "#f43f5e",
                                        }}
                                    >
                                        {course.difficulty}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[#6b7280]">Duration</span>
                                    <span className="text-white">{course.duration}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[#6b7280]">Instructor</span>
                                    <span className="text-white">{course.instructor}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[#6b7280]">Questions</span>
                                    <span className="text-white">
                                        {course.quiz.questions.length}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#13131a] border border-[#2a2a3d] rounded-2xl p-6">
                            <h3 className="text-sm font-semibold text-white mb-4">
                                Progress
                            </h3>
                            <div className="space-y-3">
                                {tabs.map((tab) => (
                                    <div
                                        key={tab.id}
                                        className="flex items-center gap-3 text-sm"
                                    >
                                        <div
                                            className={`w-5 h-5 rounded-full flex items-center justify-center ${tab.done
                                                ? "bg-[#10b981]/20"
                                                : "bg-[#1c1c27] border border-[#2a2a3d]"
                                                }`}
                                        >
                                            {tab.done && (
                                                <CheckCircle size={12} className="text-[#10b981]" />
                                            )}
                                        </div>
                                        <span
                                            className={
                                                tab.done ? "text-white" : "text-[#6b7280]"
                                            }
                                        >
                                            {tab.label}{" "}
                                            {tab.id === "quiz" && progress.quizScore > 0
                                                ? `(${progress.quizScore}%)`
                                                : ""}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
