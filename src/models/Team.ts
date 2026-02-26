import mongoose from "mongoose";

const TeamSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
    leader: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    joinRequests: [{
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
        message: String,
        timestamp: { type: Date, default: Date.now }
    }],
    maxMembers: { type: Number, default: 4 },
    requiredSkills: [String],
    githubRepo: String,
    status: { type: String, enum: ["open", "closed", "full"], default: "open" },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Team || mongoose.model("Team", TeamSchema);
