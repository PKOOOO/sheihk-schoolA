import { prisma } from "./db";
import { courses } from "./courses";

export async function getProgressForUser(userId: string) {
    return prisma.userProgress.findMany({
        where: { userId },
    });
}

export async function getCourseProgress(userId: string, courseId: string) {
    return prisma.userProgress.findUnique({
        where: { userId_courseId: { userId, courseId } },
    });
}

export async function markVideoWatched(userId: string, courseId: string) {
    return prisma.userProgress.upsert({
        where: { userId_courseId: { userId, courseId } },
        update: { videoWatched: true },
        create: { userId, courseId, videoWatched: true },
    });
}

export async function markNotesRead(userId: string, courseId: string) {
    return prisma.userProgress.upsert({
        where: { userId_courseId: { userId, courseId } },
        update: { notesRead: true },
        create: { userId, courseId, notesRead: true },
    });
}

export async function saveQuizScore(
    userId: string,
    courseId: string,
    score: number
) {
    const progress = await prisma.userProgress.upsert({
        where: { userId_courseId: { userId, courseId } },
        update: { quizScore: score, quizCompleted: true },
        create: { userId, courseId, quizScore: score, quizCompleted: true },
    });

    // Check if course is fully completed
    if (progress.videoWatched && progress.notesRead && progress.quizCompleted) {
        await prisma.userProgress.update({
            where: { userId_courseId: { userId, courseId } },
            data: { completedAt: new Date() },
        });
    }

    // Check for badges
    await checkAndAwardBadges(userId);

    return progress;
}

export async function getCompletionPercent(
    userId: string,
    courseId: string
): Promise<number> {
    const progress = await getCourseProgress(userId, courseId);
    if (!progress) return 0;

    let completed = 0;
    if (progress.videoWatched) completed++;
    if (progress.notesRead) completed++;
    if (progress.quizCompleted) completed++;

    return Math.round((completed / 3) * 100);
}

export async function getOverallProgress(userId: string) {
    const allProgress = await getProgressForUser(userId);
    const totalCourses = courses.length;
    const completedCourses = allProgress.filter((p) => p.completedAt).length;
    const totalScore = allProgress.reduce((sum, p) => sum + (p.quizScore || 0), 0);

    return {
        totalCourses,
        completedCourses,
        completionPercent: Math.round((completedCourses / totalCourses) * 100),
        totalScore,
        progress: allProgress,
    };
}

export async function checkAndAwardBadges(userId: string) {
    const allProgress = await getProgressForUser(userId);
    const completedCourses = allProgress.filter((p) => p.completedAt).length;
    const perfectScores = allProgress.filter((p) => p.quizScore === 100).length;
    const totalVideos = allProgress.filter((p) => p.videoWatched).length;

    const badgesToAward: { type: string; name: string }[] = [];

    if (completedCourses >= 1) {
        badgesToAward.push({ type: "first_course", name: "First Steps 🎯" });
    }
    if (completedCourses >= 3) {
        badgesToAward.push({ type: "three_courses", name: "Hat Trick 🏆" });
    }
    if (completedCourses >= 6) {
        badgesToAward.push({ type: "all_courses", name: "Completionist 🌟" });
    }
    if (perfectScores >= 1) {
        badgesToAward.push({ type: "perfect_quiz", name: "Quiz Master 🧠" });
    }
    if (perfectScores >= 3) {
        badgesToAward.push({ type: "triple_perfect", name: "Genius 💎" });
    }
    if (totalVideos >= 3) {
        badgesToAward.push({ type: "video_watcher", name: "Binge Learner 📺" });
    }

    for (const badge of badgesToAward) {
        await prisma.badge.upsert({
            where: { userId_badgeType: { userId, badgeType: badge.type } },
            update: {},
            create: {
                userId,
                badgeType: badge.type,
                badgeName: badge.name,
            },
        });
    }

    return prisma.badge.findMany({ where: { userId } });
}

export async function getUserBadges(userId: string) {
    return prisma.badge.findMany({
        where: { userId },
        orderBy: { earnedAt: "desc" },
    });
}
