import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";
import { generateText, gateway } from "ai";

const model = gateway("google/gemini-2.0-flash");

export async function GET() {
    const { userId } = await auth();

    // Get all leaderboard entries
    const entries = await prisma.leaderboardEntry.findMany({
        orderBy: { totalScore: "desc" },
        take: 50,
    });

    // If the current user is logged in, make sure they're in the leaderboard
    if (userId) {
        const user = await currentUser();
        const existing = entries.find((e) => e.userId === userId);
        if (!existing) {
            const allProgress = await prisma.userProgress.findMany({
                where: { userId },
            });
            const badges = await prisma.badge.findMany({ where: { userId } });
            const totalScore = allProgress.reduce(
                (sum, p) => sum + (p.quizScore || 0),
                0
            );
            const completedCourses = allProgress.filter((p) => p.completedAt).length;

            const entry = await prisma.leaderboardEntry.upsert({
                where: { userId },
                update: {
                    userName:
                        user?.firstName && user?.lastName
                            ? `${user.firstName} ${user.lastName}`
                            : user?.firstName || "Learner",
                    userImage: user?.imageUrl || null,
                    totalScore,
                    coursesCompleted: completedCourses,
                    badgesEarned: badges.length,
                },
                create: {
                    userId,
                    userName:
                        user?.firstName && user?.lastName
                            ? `${user.firstName} ${user.lastName}`
                            : user?.firstName || "Learner",
                    userImage: user?.imageUrl || null,
                    totalScore,
                    coursesCompleted: completedCourses,
                    badgesEarned: badges.length,
                },
            });
            entries.push(entry);
            entries.sort((a, b) => b.totalScore - a.totalScore);
        }
    }

    // Generate AI motivational message
    let aiMessage = "";
    try {
        if (entries.length > 0) {
            const { text } = await generateText({
                model,
                prompt: `You are the AI commentator for a learning platform leaderboard. There are ${entries.length} learners. The top scorer has ${entries[0]?.totalScore || 0} points. Generate a short (1-2 sentences), fun, motivational message about the competition. Be energetic and use 1-2 emojis. Don't mention specific names.`,
            });
            aiMessage = text;
        }
    } catch {
        aiMessage =
            "The competition is heating up! Keep learning and climbing the ranks! 🔥";
    }

    return NextResponse.json({ entries, aiMessage });
}
