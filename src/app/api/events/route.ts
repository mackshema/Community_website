import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Event from "@/models/Event";

export async function GET() {
    try {
        await dbConnect();
        const events = await Event.find({ status: { $ne: "cancelled" } }).sort({ date: 1 });
        return NextResponse.json({ success: true, events });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const event = await Event.create(body);
        return NextResponse.json({ success: true, event }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
