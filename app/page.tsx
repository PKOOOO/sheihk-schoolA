"use client";

import { useUser, SignUpButton } from "@clerk/nextjs";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Sparkles,
  BookOpen,
  Trophy,
  Users,
  ArrowRight,
  Zap,
  Brain,
  Target,
} from "lucide-react";
import SplashScreen from "@/components/splash-screen";
import CourseCard from "@/components/course-card";
import { courses } from "@/lib/courses";

const stats = [
  { label: "Active Learners", value: "2,500+", icon: Users },
  { label: "Courses Available", value: "6", icon: BookOpen },
  { label: "Quizzes Completed", value: "10K+", icon: Target },
  { label: "Badges Earned", value: "5K+", icon: Trophy },
];

const features = [
  {
    icon: BookOpen,
    title: "Rich Course Content",
    description:
      "Videos, detailed notes, and interactive quizzes for every course.",
  },
  {
    icon: Brain,
    title: "AI-Powered Tutor",
    description:
      "Get instant help from our AI chatbot that understands your learning context.",
  },
  {
    icon: Trophy,
    title: "Gamified Learning",
    description:
      "Earn badges, climb leaderboards, and compete with peers worldwide.",
  },
  {
    icon: Zap,
    title: "Track Your Progress",
    description:
      "See your completion rates, scores, and badges all in one dashboard.",
  },
];

export default function Home() {
  const { isSignedIn } = useUser();

  return (
    <>
      <SplashScreen />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8b5cf6]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#06b6d4]/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f43f5e]/5 rounded-full blur-[150px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2, duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 mb-8">
              <Sparkles size={14} className="text-[#8b5cf6]" />
              <span className="text-sm text-[#8b5cf6] font-medium">
                AI-Powered Learning Platform
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl font-bold leading-tight mb-6">
              <span className="text-white">Master Tech Skills</span>
              <br />
              <span className="gradient-text">The Fun Way</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#6b7280] max-w-2xl mx-auto mb-10 leading-relaxed">
              Join Contos10 and learn through interactive courses, quizzes, and
              AI tutoring. Earn badges, climb leaderboards, and grow with a
              community of learners.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {isSignedIn ? (
                <Link
                  href="/courses"
                  className="btn-primary text-lg px-8 py-4 flex items-center gap-2 no-underline"
                >
                  Browse Courses
                  <ArrowRight size={18} />
                </Link>
              ) : (
                <SignUpButton mode="modal">
                  <button className="btn-primary text-lg px-8 py-4 flex items-center gap-2">
                    Get Started Free
                    <ArrowRight size={18} />
                  </button>
                </SignUpButton>
              )}
              <Link
                href="/courses"
                className="btn-secondary text-lg px-8 py-4 no-underline"
              >
                Explore Catalog
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-[#2a2a3d]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon
                  size={28}
                  className="mx-auto mb-3 text-[#8b5cf6]"
                />
                <div className="text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-[#6b7280]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why <span className="gradient-text">Contos10</span>?
            </h2>
            <p className="text-[#6b7280] text-lg max-w-xl mx-auto">
              Everything you need to accelerate your learning journey
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-[#13131a] border border-[#2a2a3d] card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-[#8b5cf6]/10 flex items-center justify-center mb-4">
                  <f.icon size={22} className="text-[#8b5cf6]" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-[#6b7280] leading-relaxed">
                  {f.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 bg-[#0d0d14]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                Featured <span className="gradient-text">Courses</span>
              </h2>
              <p className="text-[#6b7280]">
                Start learning with our top-rated courses
              </p>
            </div>
            <Link
              href="/courses"
              className="hidden sm:flex items-center gap-2 text-[#8b5cf6] font-medium hover:text-[#a78bfa] transition-colors no-underline"
            >
              View All <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 3).map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>

          <Link
            href="/courses"
            className="sm:hidden flex items-center justify-center gap-2 mt-8 text-[#8b5cf6] font-medium no-underline"
          >
            View All Courses <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 rounded-3xl relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(6,182,212,0.1))",
              border: "1px solid rgba(139,92,246,0.2)",
            }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-[#6b7280] text-lg mb-8 max-w-lg mx-auto">
              Join thousands of learners and start your journey today. It&apos;s
              free to get started.
            </p>
            {isSignedIn ? (
              <Link
                href="/courses"
                className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2 no-underline"
              >
                Continue Learning
                <ArrowRight size={18} />
              </Link>
            ) : (
              <SignUpButton mode="modal">
                <button className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2">
                  Sign Up Now
                  <ArrowRight size={18} />
                </button>
              </SignUpButton>
            )}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#2a2a3d]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="gradient-text text-2xl font-bold mb-3">CONTOS10</div>
          <p className="text-sm text-[#6b7280]">
            © {new Date().getFullYear()} Contos10. Learn. Grow. Compete.
          </p>
        </div>
      </footer>
    </>
  );
}
