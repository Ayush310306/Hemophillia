const mongoose = require("mongoose");

const screeningSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Raw answers
    q1EmergencySymptoms: [{ type: String }],
    q2BleedMinorCuts: { type: String },
    q3DentalSurgeryBleeding: { type: String },
    q4Bruises: { type: String },
    q5MuscleSwelling: { type: String },
    q6JointSwelling: { type: String },
    q7JointsList: [{ type: String }],
    q8JointWarmthTightness: { type: String },
    q9BloodUrineStool: { type: String },
    q10FamilyHistory: { type: String },
    q10MaleRelativeFlag: { type: Boolean },
    q11HeavyMenstrual: { type: String },
    q12PreviousTesting: { type: String },
    q12FactorLow: { type: String },
    // Derived scoring
    emergencyFlag: { type: Boolean, default: false },
    totalScore: { type: Number, default: 0 },
    riskLevel: {
      type: String,
      enum: ["Low", "Moderate", "High", "Emergency"],
      default: "Low",
    },
    strongSuspicionFlag: { type: Boolean, default: false },
    summaryText: { type: String },
    recommendation: { type: String },
    suggestedTests: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("ScreeningSession", screeningSessionSchema);

