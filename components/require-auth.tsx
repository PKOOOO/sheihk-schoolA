"use client";

import { useUser, SignInButton } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";

export default function RequireAuth({ children }: { children: React.ReactNode }) {
    const { isSignedIn, isLoaded } = useUser();

    if (!isLoaded) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-[#8b5cf6] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!isSignedIn) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center max-w-sm mx-auto p-8"
                >
                    <div className="w-16 h-16 rounded-2xl bg-[#8b5cf6]/10 flex items-center justify-center mx-auto mb-6">
                        <Lock size={28} className="text-[#8b5cf6]" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">Sign in to continue</h2>
                    <p className="text-[#6b7280] mb-6">
                        You need to be signed in to access this page.
                    </p>
                    <SignInButton mode="modal">
                        <button className="btn-primary px-8 py-3 text-base">
                            Sign In
                        </button>
                    </SignInButton>
                </motion.div>
            </div>
        );
    }

    return <>{children}</>;
}
