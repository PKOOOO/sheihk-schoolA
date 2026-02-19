import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getUserBadges } from "@/lib/progress";

export async function GET() {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const badges = await getUserBadges(userId);
    return NextResponse.json({ badges });
}
