import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
    try {
        await dbConnect();
        const { firebaseId, email, name, role } = await req.json();

        // Check if user already exists
        let user = await User.findOne({ firebaseId });

        if (!user) {
            user = await User.create({
                firebaseId,
                email,
                name,
                role: role || "member",
                specialization: "Both", // Default
                bio: "New Sentinel initializing...",
                avatar: name?.substring(0, 2).toUpperCase() || "CS",
                points: 0,
                aiPoints: 0,
                cyberPoints: 0,
                badges: [],
                skills: [],
                projects: []
            });
        }

        return NextResponse.json({ success: true, user }, { status: 201 });
    } catch (error: any) {
        console.error("Registration Error:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
