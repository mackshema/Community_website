import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    type: { type: String, enum: ["hackathon", "workshop", "poster", "session", "rotation"], required: true },
    date: { type: Date, required: true },
    location: String,
    college: String,
    posterImage: String,
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    teams: [{ type: mongoose.Schema.Types.ObjectId, ref: "Team" }],
    maxParticipants: Number,
    points: { type: Number, default: 100 },
    status: { type: String, enum: ["upcoming", "active", "completed", "cancelled"], default: "upcoming" },
    tags: [String],
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Event || mongoose.model("Event", EventSchema);
