import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || "overall";

    try {
        await dbConnect();

        let sortField = "points";
        if (category === "ai") sortField = "aiPoints";
        if (category === "cyber") sortField = "cyberPoints";

        const users = await User.find({})
            .sort({ [sortField]: -1 })
            .limit(20);

        const leaderboard = users.map((user, index) => ({
            id: user._id,
            name: user.name || "Anonymous Sentinel",
            points: (user[sortField] || 0).toLocaleString(),
            rank: index + 1,
            avatar: (user.name || "CS").substring(0, 2).toUpperCase(),
            delta: index < 5 ? "up" : "none",
            stats: {
                events: 0,
                projects: user.projects?.length || 0,
                score: (user.points || 0) > 1000 ? 99 : 85
            }
        }));

        return NextResponse.json({ success: true, leaderboard });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
