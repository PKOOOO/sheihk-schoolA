"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react";

const WELCOME_MSG = {
    id: "welcome",
    role: "assistant" as const,
    content:
        "Hey there! 👋 I'm your AI tutor. Ask me anything about your courses — I'm here to help you learn!",
};

export default function AIChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [inputValue, setInputValue] = useState("");

    const { messages, status, sendMessage } = useChat();

    const isLoading = status === "streaming" || status === "submitted";

    const allMessages = [WELCOME_MSG, ...messages];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    useEffect(() => {
        if (isOpen) inputRef.current?.focus();
    }, [isOpen]);

    function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!inputValue.trim() || isLoading) return;
        const text = inputValue;
        setInputValue("");
        sendMessage({ text });
    }

    function getMessageText(msg: { content?: string; parts?: Array<{ type: string; text?: string }> }) {
        if (msg.content) return msg.content;
        if (msg.parts) {
            return msg.parts
                .filter((p) => p.type === "text" && p.text)
                .map((p) => p.text)
                .join("");
        }
        return "";
    }

    return (
        <>
            {/* Floating Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
                style={{
                    background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                {isOpen ? (
                    <X size={24} className="text-white" />
                ) : (
                    <MessageCircle size={24} className="text-white" />
                )}
            </motion.button>

            {/* Chat Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed bottom-24 right-6 z-50 w-[90vw] sm:w-[400px] h-[500px] rounded-2xl overflow-hidden flex flex-col"
                        style={{
                            background: "rgba(13, 13, 20, 0.95)",
                            backdropFilter: "blur(20px)",
                            border: "1px solid rgba(139, 92, 246, 0.2)",
                            boxShadow:
                                "0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(139,92,246,0.1)",
                        }}
                    >
                        {/* Header */}
                        <div
                            className="px-5 py-4 flex items-center gap-3"
                            style={{
                                background:
                                    "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(6,182,212,0.1))",
                                borderBottom: "1px solid rgba(139,92,246,0.15)",
                            }}
                        >
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center">
                                <Sparkles size={18} className="text-white" />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-white">AI Tutor</h3>
                                <p className="text-xs text-[#6b7280]">
                                    Powered by Contos10 AI
                                </p>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                            {allMessages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""
                                        }`}
                                >
                                    <div
                                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${msg.role === "user"
                                                ? "bg-[#8b5cf6]/20"
                                                : "bg-gradient-to-br from-[#8b5cf6]/30 to-[#06b6d4]/30"
                                            }`}
                                    >
                                        {msg.role === "user" ? (
                                            <User size={14} className="text-[#8b5cf6]" />
                                        ) : (
                                            <Bot size={14} className="text-[#06b6d4]" />
                                        )}
                                    </div>
                                    <div
                                        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.role === "user"
                                                ? "bg-[#8b5cf6] text-white rounded-tr-md"
                                                : "bg-[#1c1c27] text-[#e8e8ed] rounded-tl-md"
                                            }`}
                                    >
                                        {getMessageText(msg)}
                                    </div>
                                </div>
                            ))}
                            {isLoading && allMessages[allMessages.length - 1]?.role === "user" && (
                                <div className="flex gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#8b5cf6]/30 to-[#06b6d4]/30 flex items-center justify-center">
                                        <Bot size={14} className="text-[#06b6d4]" />
                                    </div>
                                    <div className="bg-[#1c1c27] px-4 py-3 rounded-2xl rounded-tl-md">
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 bg-[#6b7280] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                                            <span className="w-2 h-2 bg-[#6b7280] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                                            <span className="w-2 h-2 bg-[#6b7280] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form
                            onSubmit={onSubmit}
                            className="px-4 py-3 flex gap-2"
                            style={{
                                borderTop: "1px solid rgba(139,92,246,0.15)",
                                background: "rgba(19,19,26,0.8)",
                            }}
                        >
                            <input
                                ref={inputRef}
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ask me anything..."
                                className="flex-1 bg-[#1c1c27] text-white text-sm px-4 py-2.5 rounded-xl border border-[#2a2a3d] focus:outline-none focus:border-[#8b5cf6] transition-colors placeholder-[#4b5563]"
                            />
                            <button
                                type="submit"
                                disabled={isLoading || !inputValue.trim()}
                                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-40"
                                style={{
                                    background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                                }}
                            >
                                <Send size={16} className="text-white" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
