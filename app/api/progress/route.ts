import { NextRequest, NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";
import {
    getCourseProgress,
    getCompletionPercent,
    markVideoWatched,
    markNotesRead,
    saveQuizScore,
} from "@/lib/progress";

export async function GET(req: NextRequest) {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const courseId = req.nextUrl.searchParams.get("courseId");
    if (!courseId) {
        return NextResponse.json({ error: "Missing courseId" }, { status: 400 });
    }

    const progress = await getCourseProgress(userId, courseId);
    const completionPercent = await getCompletionPercent(userId, courseId);

    return NextResponse.json({ progress, completionPercent });
}

export async function POST(req: NextRequest) {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await currentUser();
    const userName =
        user?.firstName && user?.lastName
            ? `${user.firstName} ${user.lastName}`
            : user?.firstName || "Learner";

    const { courseId, type, score } = await req.json();

    if (!courseId || !type) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    if (type === "video") {
        await markVideoWatched(userId, courseId);
    } else if (type === "notes") {
        await markNotesRead(userId, courseId);
    } else if (type === "quiz") {
        await saveQuizScore(userId, courseId, score);
    }

    // Update leaderboard entry
    const allProgress = await prisma.userProgress.findMany({
        where: { userId },
    });
    const badges = await prisma.badge.findMany({ where: { userId } });
    const totalScore = allProgress.reduce((sum, p) => sum + (p.quizScore || 0), 0);
    const completedCourses = allProgress.filter((p) => p.completedAt).length;

    await prisma.leaderboardEntry.upsert({
        where: { userId },
        update: {
            userName,
            userImage: user?.imageUrl || null,
            totalScore,
            coursesCompleted: completedCourses,
            badgesEarned: badges.length,
        },
        create: {
            userId,
            userName,
            userImage: user?.imageUrl || null,
            totalScore,
            coursesCompleted: completedCourses,
            badgesEarned: badges.length,
        },
    });

    return NextResponse.json({ success: true });
}
