import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    firebaseId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    specialization: { type: String, enum: ["AI", "Cyber", "Both"], default: "Both" },
    bio: String,
    skills: [String],
    github: String,
    linkedin: String,
    banner: String,
    projects: [{
        name: String,
        url: String,
        description: String,
        techStack: [String]
    }],
    points: { type: Number, default: 0 },
    aiPoints: { type: Number, default: 0 },
    cyberPoints: { type: Number, default: 0 },
    role: { type: String, enum: ["member", "admin", "event-organizer"], default: "member" },
    badges: [{
        name: String,
        icon: String,
        date: { type: Date, default: Date.now }
    }],
    college: String,
    avatar: String,
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
