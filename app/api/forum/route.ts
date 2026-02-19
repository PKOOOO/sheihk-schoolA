import { NextRequest, NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";

export async function GET() {
    const threads = await prisma.forumThread.findMany({
        orderBy: { createdAt: "desc" },
        include: { _count: { select: { replies: true } } },
    });

    return NextResponse.json({ threads });
}

export async function POST(req: NextRequest) {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await currentUser();
    const { title, content, category } = await req.json();

    if (!title?.trim() || !content?.trim()) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const thread = await prisma.forumThread.create({
        data: {
            userId,
            userName:
                user?.firstName && user?.lastName
                    ? `${user.firstName} ${user.lastName}`
                    : user?.firstName || "Learner",
            userImage: user?.imageUrl || null,
            title: title.trim(),
            content: content.trim(),
            category: category || "General",
        },
        include: { _count: { select: { replies: true } } },
    });

    return NextResponse.json({ thread });
}
