const mongoose = require("mongoose");

const hemophiliaDetailsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    patientProfileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PatientProfile",
    },
    // Clinical classification
    type: { type: String, enum: ["A", "B", "C", "Unknown"], default: "Unknown" },
    severity: {
      type: String,
      enum: ["Mild", "Moderate", "Severe", "Unknown"],
      default: "Unknown",
    },
    ageAtDiagnosis: { type: Number },
    // Family / therapy
    familyHistory: { type: String },
    geneticTestingDone: { type: String },
    currentFactorTherapy: { type: String },
    otherMedications: { type: String },
    // Bleeding pattern
    jointsAffected: [{ type: String }],
    targetJoint: { type: String },
    bleedFrequency: { type: String },
    lastBleedDate: { type: Date },
    // Physiotherapy & mobility
    underPhysiotherapy: { type: Boolean },
    mobilityLimitation: { type: String },
    assistiveDevices: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("HemophiliaDetails", hemophiliaDetailsSchema);

