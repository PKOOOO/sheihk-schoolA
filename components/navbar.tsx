"use client";

import { useState } from "react";
import Link from "next/link";
import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import {
    BookOpen,
    Trophy,
    MessageSquare,
    LayoutDashboard,
    Menu,
    X,
    GraduationCap,
} from "lucide-react";

const navLinks = [
    { href: "/courses", label: "Courses", icon: BookOpen },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/forum", label: "Forum", icon: MessageSquare },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

export default function Navbar() {
    const { isSignedIn } = useUser();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 no-underline">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center">
                            <GraduationCap size={20} className="text-white" />
                        </div>
                        <span className="text-xl font-bold gradient-text">CONTOS10</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-[#9ca3af] hover:text-white hover:bg-[#1c1c27] transition-all duration-200 no-underline"
                            >
                                <link.icon size={16} />
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Auth */}
                    <div className="flex items-center gap-3">
                        {isSignedIn ? (
                            <UserButton
                                appearance={{
                                    elements: {
                                        avatarBox: "w-9 h-9 ring-2 ring-[#8b5cf6]/50",
                                    },
                                }}
                            />
                        ) : (
                            <SignInButton mode="modal">
                                <button className="btn-primary text-sm py-2 px-5">
                                    Sign In
                                </button>
                            </SignInButton>
                        )}

                        {/* Mobile toggle */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden p-2 rounded-xl text-[#9ca3af] hover:text-white hover:bg-[#1c1c27] transition-colors"
                        >
                            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden overflow-hidden glass border-t border-[#2a2a3d]"
                    >
                        <div className="px-4 py-3 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#9ca3af] hover:text-white hover:bg-[#1c1c27] transition-all no-underline"
                                >
                                    <link.icon size={18} />
                                    <span className="font-medium">{link.label}</span>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
