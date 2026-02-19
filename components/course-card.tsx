"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, BarChart3, User } from "lucide-react";
import type { Course } from "@/lib/courses";

interface CourseCardProps {
    course: Course;
    progress?: number;
    index?: number;
}

export default function CourseCard({ course, progress = 0, index = 0 }: CourseCardProps) {
    const difficultyColor = {
        Beginner: "#10b981",
        Intermediate: "#f59e0b",
        Advanced: "#f43f5e",
    }[course.difficulty];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
        >
            <Link href={`/courses/${course.id}`} className="block no-underline">
                <div className="rounded-2xl overflow-hidden bg-[#13131a] border border-[#2a2a3d] card-hover">
                    {/* Thumbnail */}
                    <div className="relative h-44 overflow-hidden">
                        <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#13131a] via-transparent to-transparent" />
                        <div
                            className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-semibold"
                            style={{
                                background: `${difficultyColor}20`,
                                color: difficultyColor,
                                border: `1px solid ${difficultyColor}40`,
                            }}
                        >
                            {course.difficulty}
                        </div>
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-medium bg-[#8b5cf6]/20 text-[#8b5cf6] border border-[#8b5cf6]/30">
                            {course.category}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">
                            {course.title}
                        </h3>
                        <p className="text-sm text-[#6b7280] mb-4 line-clamp-2">
                            {course.description}
                        </p>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-xs text-[#6b7280] mb-4">
                            <span className="flex items-center gap-1">
                                <Clock size={13} />
                                {course.duration}
                            </span>
                            <span className="flex items-center gap-1">
                                <BarChart3 size={13} />
                                {course.quiz.questions.length} questions
                            </span>
                            <span className="flex items-center gap-1">
                                <User size={13} />
                                {course.instructor}
                            </span>
                        </div>

                        {/* Progress */}
                        {progress > 0 && (
                            <div>
                                <div className="flex justify-between text-xs mb-1.5">
                                    <span className="text-[#6b7280]">Progress</span>
                                    <span className="text-[#8b5cf6] font-semibold">{progress}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div
                                        className="progress-bar-fill"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
