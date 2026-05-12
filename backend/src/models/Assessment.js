    const mongoose = require("mongoose");

    const assessmentSchema = new mongoose.Schema(
    {
        userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        },

        patientId: {
        type: String,
        required: true,
        },

        score: Number,
        riskLevel: String,

        answers: [
        {
            question: String,
            answer: String,
        },
        ],

        explanation: [String],

    },
    { timestamps: true }
    );

    module.exports = mongoose.model("Assessment", assessmentSchema);