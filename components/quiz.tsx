"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, RotateCcw, Trophy } from "lucide-react";
import type { Quiz as QuizType } from "@/lib/courses";

interface QuizProps {
    quiz: QuizType;
    courseId: string;
    onComplete: (score: number) => void;
}

export default function Quiz({ quiz, courseId, onComplete }: QuizProps) {
    const [currentQ, setCurrentQ] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [answered, setAnswered] = useState(false);
    const [correct, setCorrect] = useState(0);
    const [finished, setFinished] = useState(false);

    const question = quiz.questions[currentQ];
    const totalQuestions = quiz.questions.length;
    const score = Math.round((correct / totalQuestions) * 100);

    function handleSelect(optionIndex: number) {
        if (answered) return;
        setSelected(optionIndex);
        setAnswered(true);
        if (optionIndex === question.correctIndex) {
            setCorrect((c) => c + 1);
        }
    }

    function handleNext() {
        if (currentQ < totalQuestions - 1) {
            setCurrentQ((q) => q + 1);
            setSelected(null);
            setAnswered(false);
        } else {
            const finalScore = Math.round(
                ((correct + (selected === question.correctIndex ? 0 : 0)) / totalQuestions) * 100
            );
            setFinished(true);
            onComplete(finalScore);
        }
    }

    function handleRestart() {
        setCurrentQ(0);
        setSelected(null);
        setAnswered(false);
        setCorrect(0);
        setFinished(false);
    }

    if (finished) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                    className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
                    style={{
                        background:
                            score >= 80
                                ? "linear-gradient(135deg, #10b981, #06b6d4)"
                                : score >= 50
                                    ? "linear-gradient(135deg, #f59e0b, #f97316)"
                                    : "linear-gradient(135deg, #f43f5e, #ec4899)",
                    }}
                >
                    <Trophy size={40} className="text-white" />
                </motion.div>
                <h3 className="text-3xl font-bold text-white mb-2">
                    {score >= 80 ? "Excellent! 🎉" : score >= 50 ? "Good try! 💪" : "Keep learning! 📚"}
                </h3>
                <p className="text-[#6b7280] text-lg mb-2">
                    You scored <span className="text-white font-bold">{score}%</span>
                </p>
                <p className="text-[#6b7280] mb-8">
                    {correct} out of {totalQuestions} questions correct
                </p>
                <button onClick={handleRestart} className="btn-secondary inline-flex items-center gap-2">
                    <RotateCcw size={16} />
                    Try Again
                </button>
            </motion.div>
        );
    }

    return (
        <div>
            {/* Progress */}
            <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-[#6b7280]">
                    Question {currentQ + 1} of {totalQuestions}
                </span>
                <span className="text-sm font-medium text-[#8b5cf6]">
                    {correct} correct
                </span>
            </div>
            <div className="progress-bar mb-8">
                <div
                    className="progress-bar-fill"
                    style={{ width: `${((currentQ + 1) / totalQuestions) * 100}%` }}
                />
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQ}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <h3 className="text-xl font-semibold text-white mb-6">
                        {question.question}
                    </h3>

                    <div className="space-y-3">
                        {question.options.map((option, i) => {
                            let cls =
                                "w-full text-left px-5 py-4 rounded-xl border transition-all cursor-pointer ";
                            if (answered) {
                                if (i === question.correctIndex) {
                                    cls += "quiz-correct border-[#10b981] bg-[#10b981]/10 text-white";
                                } else if (i === selected && i !== question.correctIndex) {
                                    cls += "quiz-wrong border-[#f43f5e] bg-[#f43f5e]/10 text-white";
                                } else {
                                    cls +=
                                        "border-[#2a2a3d] bg-[#13131a] text-[#6b7280] opacity-50";
                                }
                            } else if (i === selected) {
                                cls +=
                                    "border-[#8b5cf6] bg-[#8b5cf6]/10 text-white";
                            } else {
                                cls +=
                                    "border-[#2a2a3d] bg-[#13131a] text-[#e8e8ed] hover:border-[#8b5cf6]/50 hover:bg-[#1c1c27]";
                            }

                            return (
                                <motion.button
                                    key={i}
                                    onClick={() => handleSelect(i)}
                                    disabled={answered}
                                    className={cls}
                                    whileHover={!answered ? { scale: 1.01 } : {}}
                                    whileTap={!answered ? { scale: 0.99 } : {}}
                                >
                                    <span className="flex items-center gap-3">
                                        <span className="w-8 h-8 rounded-lg bg-[#1c1c27] border border-[#2a2a3d] flex items-center justify-center text-sm font-medium shrink-0">
                                            {String.fromCharCode(65 + i)}
                                        </span>
                                        <span>{option}</span>
                                        {answered && i === question.correctIndex && (
                                            <CheckCircle size={20} className="ml-auto text-[#10b981]" />
                                        )}
                                        {answered && i === selected && i !== question.correctIndex && (
                                            <XCircle size={20} className="ml-auto text-[#f43f5e]" />
                                        )}
                                    </span>
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Next */}
            {answered && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex justify-end"
                >
                    <button onClick={handleNext} className="btn-primary">
                        {currentQ < totalQuestions - 1 ? "Next Question" : "See Results"}
                    </button>
                </motion.div>
            )}
        </div>
    );
}
