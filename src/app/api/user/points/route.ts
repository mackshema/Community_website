import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
    try {
        await dbConnect();
        const { firebaseId, points, type } = await req.json();

        if (!firebaseId) {
            return NextResponse.json({ success: false, error: "Missing identity" }, { status: 400 });
        }

        const update: any = { $inc: { points: points || 0 } };
        if (type === "AI") update.$inc.aiPoints = points || 0;
        if (type === "Cyber") update.$inc.cyberPoints = points || 0;

        const user = await User.findOneAndUpdate(
            { firebaseId },
            update,
            { new: true }
        );

        if (!user) {
            return NextResponse.json({ success: false, error: "Sentinel not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true, points: user.points || 0 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
