import mongoose from "mongoose";

const AssessmentSchema = new mongoose.Schema({
    title: { type: String, required: true },
    type: { type: String, enum: ["AI", "Cyber", "Mixed"], required: true },
    difficulty: { type: String, enum: ["Beginner", "Intermediate", "Advanced", "Elite"], default: "Beginner" },
    questions: [{
        question: String,
        options: [String],
        correctAnswer: Number, // Index of the correct option
        explanation: String
    }],
    pointsAwarded: { type: Number, default: 100 },
    timeLimit: { type: Number, default: 300 }, // in seconds
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Assessment || mongoose.model("Assessment", AssessmentSchema);
