import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getOverallProgress } from "@/lib/progress";

export async function GET() {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const overview = await getOverallProgress(userId);
    return NextResponse.json(overview);
}
