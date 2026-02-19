"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import CourseCard from "@/components/course-card";
import { courses, categories } from "@/lib/courses";

export default function CoursesPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [search, setSearch] = useState("");

    const filtered = courses.filter((c) => {
        const matchesCategory =
            activeCategory === "All" || c.category === activeCategory;
        const matchesSearch =
            c.title.toLowerCase().includes(search.toLowerCase()) ||
            c.description.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10"
                >
                    <h1 className="text-4xl font-bold text-white mb-3">
                        Course <span className="gradient-text">Catalog</span>
                    </h1>
                    <p className="text-[#6b7280] text-lg">
                        Explore our collection of expert-crafted courses
                    </p>
                </motion.div>

                {/* Search & Filter */}
                <div className="mb-8 space-y-4">
                    <div className="relative max-w-md">
                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b7280]"
                        />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-[#13131a] border border-[#2a2a3d] rounded-xl pl-11 pr-4 py-3 text-white text-sm focus:outline-none focus:border-[#8b5cf6] transition-colors placeholder-[#4b5563]"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === cat
                                        ? "tab-active"
                                        : "bg-[#13131a] text-[#6b7280] border border-[#2a2a3d] hover:text-white hover:border-[#8b5cf6]/50"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                {filtered.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((course, i) => (
                            <CourseCard key={course.id} course={course} index={i} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-[#6b7280] text-lg">
                            No courses found matching your criteria.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
