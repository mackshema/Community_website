import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Post from "@/models/Post";

export async function GET() {
    try {
        await dbConnect();
        const posts = await Post.find({})
            .populate("author", "name avatar role")
            .sort({ createdAt: -1 });
        return NextResponse.json({ success: true, posts });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const post = await Post.create(body);
        return NextResponse.json({ success: true, post }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
