import { NextRequest, NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ threadId: string }> }
) {
    const { threadId } = await params;

    const replies = await prisma.forumReply.findMany({
        where: { threadId },
        orderBy: { createdAt: "asc" },
    });

    return NextResponse.json({ replies });
}

export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ threadId: string }> }
) {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { threadId } = await params;
    const user = await currentUser();
    const { content } = await req.json();

    if (!content?.trim()) {
        return NextResponse.json({ error: "Missing content" }, { status: 400 });
    }

    const reply = await prisma.forumReply.create({
        data: {
            userId,
            userName:
                user?.firstName && user?.lastName
                    ? `${user.firstName} ${user.lastName}`
                    : user?.firstName || "Learner",
            userImage: user?.imageUrl || null,
            content: content.trim(),
            threadId,
        },
    });

    return NextResponse.json({ reply });
}
