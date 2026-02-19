"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import {
    MessageSquare,
    Plus,
    Send,
    ArrowLeft,
    Clock,
    User,
    Hash,
} from "lucide-react";

interface Thread {
    id: string;
    userId: string;
    userName: string;
    userImage: string | null;
    title: string;
    content: string;
    category: string;
    createdAt: string;
    _count?: { replies: number };
}

interface Reply {
    id: string;
    userId: string;
    userName: string;
    userImage: string | null;
    content: string;
    createdAt: string;
}

const forumCategories = ["All", "General", "Web Dev", "Data Science", "AI & ML", "Help"];

export default function ForumPage() {
    const { user } = useUser();
    const [threads, setThreads] = useState<Thread[]>([]);
    const [selectedThread, setSelectedThread] = useState<Thread | null>(null);
    const [replies, setReplies] = useState<Reply[]>([]);
    const [showCreate, setShowCreate] = useState(false);
    const [newTitle, setNewTitle] = useState("");
    const [newContent, setNewContent] = useState("");
    const [newCategory, setNewCategory] = useState("General");
    const [replyContent, setReplyContent] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadThreads();
    }, []);

    async function loadThreads() {
        try {
            const res = await fetch("/api/forum");
            const data = await res.json();
            setThreads(data.threads || []);
        } catch {
        } finally {
            setLoading(false);
        }
    }

    async function loadReplies(threadId: string) {
        try {
            const res = await fetch(`/api/forum/${threadId}`);
            const data = await res.json();
            setReplies(data.replies || []);
        } catch { }
    }

    async function createThread() {
        if (!newTitle.trim() || !newContent.trim()) return;
        try {
            const res = await fetch("/api/forum", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: newTitle,
                    content: newContent,
                    category: newCategory,
                }),
            });
            const data = await res.json();
            setThreads((prev) => [data.thread, ...prev]);
            setNewTitle("");
            setNewContent("");
            setShowCreate(false);
        } catch { }
    }

    async function createReply() {
        if (!replyContent.trim() || !selectedThread) return;
        try {
            const res = await fetch(`/api/forum/${selectedThread.id}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content: replyContent }),
            });
            const data = await res.json();
            setReplies((prev) => [...prev, data.reply]);
            setReplyContent("");
        } catch { }
    }

    function openThread(thread: Thread) {
        setSelectedThread(thread);
        loadReplies(thread.id);
    }

    const filtered =
        activeFilter === "All"
            ? threads
            : threads.filter((t) => t.category === activeFilter);

    function timeAgo(dateStr: string) {
        const diff = Date.now() - new Date(dateStr).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 60) return `${mins}m ago`;
        const hrs = Math.floor(mins / 60);
        if (hrs < 24) return `${hrs}h ago`;
        const days = Math.floor(hrs / 24);
        return `${days}d ago`;
    }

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
                    className="flex items-center justify-between mb-10"
                >
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-3 flex items-center gap-3">
                            <MessageSquare className="text-[#8b5cf6]" size={36} />
                            Discussion Forum
                        </h1>
                        <p className="text-[#6b7280] text-lg">
                            Learn together, grow together
                        </p>
                    </div>
                    {!selectedThread && (
                        <button
                            onClick={() => setShowCreate(true)}
                            className="btn-primary flex items-center gap-2"
                        >
                            <Plus size={18} />
                            New Thread
                        </button>
                    )}
                </motion.div>

                <AnimatePresence mode="wait">
                    {selectedThread ? (
                        /* Thread Detail */
                        <motion.div
                            key="thread-detail"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <button
                                onClick={() => {
                                    setSelectedThread(null);
                                    setReplies([]);
                                }}
                                className="flex items-center gap-2 text-[#6b7280] hover:text-white transition-colors mb-6"
                            >
                                <ArrowLeft size={16} /> Back to Threads
                            </button>

                            <div className="bg-[#13131a] border border-[#2a2a3d] rounded-2xl p-6 mb-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center">
                                        {selectedThread.userImage ? (
                                            <img
                                                src={selectedThread.userImage}
                                                alt=""
                                                className="w-full h-full object-cover rounded-full"
                                            />
                                        ) : (
                                            <span className="text-sm font-bold text-white">
                                                {selectedThread.userName.charAt(0).toUpperCase()}
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-white">
                                            {selectedThread.userName}
                                        </h3>
                                        <p className="text-xs text-[#6b7280]">
                                            {timeAgo(selectedThread.createdAt)}
                                        </p>
                                    </div>
                                </div>
                                <h2 className="text-xl font-bold text-white mb-3">
                                    {selectedThread.title}
                                </h2>
                                <p className="text-[#9ca3af] leading-relaxed">
                                    {selectedThread.content}
                                </p>
                            </div>

                            {/* Replies */}
                            <div className="space-y-4 mb-6">
                                {replies.map((reply, i) => (
                                    <motion.div
                                        key={reply.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="bg-[#0d0d14] border border-[#1c1c27] rounded-xl p-5 ml-8"
                                    >
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-8 h-8 rounded-full bg-[#1c1c27] flex items-center justify-center">
                                                <User size={14} className="text-[#6b7280]" />
                                            </div>
                                            <div>
                                                <span className="text-sm font-medium text-white">
                                                    {reply.userName}
                                                </span>
                                                <span className="text-xs text-[#6b7280] ml-2">
                                                    {timeAgo(reply.createdAt)}
                                                </span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-[#9ca3af] leading-relaxed">
                                            {reply.content}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Reply Input */}
                            <div className="flex gap-3">
                                <input
                                    value={replyContent}
                                    onChange={(e) => setReplyContent(e.target.value)}
                                    placeholder="Write a reply..."
                                    onKeyDown={(e) => e.key === "Enter" && createReply()}
                                    className="flex-1 bg-[#13131a] border border-[#2a2a3d] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#8b5cf6] transition-colors placeholder-[#4b5563]"
                                />
                                <button
                                    onClick={createReply}
                                    disabled={!replyContent.trim()}
                                    className="btn-primary px-5 disabled:opacity-40"
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        /* Thread List */
                        <motion.div
                            key="thread-list"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            {/* Filter Tabs */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {forumCategories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveFilter(cat)}
                                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeFilter === cat
                                                ? "tab-active"
                                                : "bg-[#13131a] text-[#6b7280] border border-[#2a2a3d] hover:text-white"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            {/* Create Thread Modal */}
                            <AnimatePresence>
                                {showCreate && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="overflow-hidden mb-6"
                                    >
                                        <div className="bg-[#13131a] border border-[#8b5cf6]/30 rounded-2xl p-6">
                                            <h3 className="text-lg font-semibold text-white mb-4">
                                                Create New Thread
                                            </h3>
                                            <input
                                                value={newTitle}
                                                onChange={(e) => setNewTitle(e.target.value)}
                                                placeholder="Thread title..."
                                                className="w-full bg-[#0d0d14] border border-[#2a2a3d] rounded-xl px-4 py-3 text-white text-sm mb-3 focus:outline-none focus:border-[#8b5cf6] placeholder-[#4b5563]"
                                            />
                                            <textarea
                                                value={newContent}
                                                onChange={(e) => setNewContent(e.target.value)}
                                                placeholder="What would you like to discuss?"
                                                rows={4}
                                                className="w-full bg-[#0d0d14] border border-[#2a2a3d] rounded-xl px-4 py-3 text-white text-sm mb-3 focus:outline-none focus:border-[#8b5cf6] placeholder-[#4b5563] resize-none"
                                            />
                                            <div className="flex items-center gap-3">
                                                <select
                                                    value={newCategory}
                                                    onChange={(e) => setNewCategory(e.target.value)}
                                                    className="bg-[#0d0d14] border border-[#2a2a3d] rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#8b5cf6]"
                                                >
                                                    {forumCategories
                                                        .filter((c) => c !== "All")
                                                        .map((c) => (
                                                            <option key={c} value={c}>
                                                                {c}
                                                            </option>
                                                        ))}
                                                </select>
                                                <div className="flex-1" />
                                                <button
                                                    onClick={() => setShowCreate(false)}
                                                    className="btn-secondary text-sm"
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    onClick={createThread}
                                                    disabled={!newTitle.trim() || !newContent.trim()}
                                                    className="btn-primary text-sm disabled:opacity-40"
                                                >
                                                    Post Thread
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Threads */}
                            {filtered.length === 0 ? (
                                <div className="text-center py-20">
                                    <MessageSquare
                                        size={48}
                                        className="mx-auto text-[#2a2a3d] mb-4"
                                    />
                                    <h3 className="text-lg font-medium text-white mb-2">
                                        No threads yet
                                    </h3>
                                    <p className="text-[#6b7280]">
                                        Be the first to start a discussion!
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {filtered.map((thread, i) => (
                                        <motion.button
                                            key={thread.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            onClick={() => openThread(thread)}
                                            className="w-full text-left bg-[#13131a] border border-[#2a2a3d] rounded-xl p-5 card-hover"
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center shrink-0">
                                                    <span className="text-sm font-bold text-white">
                                                        {thread.userName.charAt(0).toUpperCase()}
                                                    </span>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="text-base font-semibold text-white mb-1 truncate">
                                                        {thread.title}
                                                    </h3>
                                                    <p className="text-sm text-[#6b7280] line-clamp-2 mb-3">
                                                        {thread.content}
                                                    </p>
                                                    <div className="flex items-center gap-4 text-xs text-[#4b5563]">
                                                        <span className="flex items-center gap-1">
                                                            <User size={12} />
                                                            {thread.userName}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Clock size={12} />
                                                            {timeAgo(thread.createdAt)}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Hash size={12} />
                                                            {thread.category}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <MessageSquare size={12} />
                                                            {thread._count?.replies || 0} replies
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.button>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
