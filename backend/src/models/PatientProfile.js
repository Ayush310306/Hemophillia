const mongoose = require("mongoose");

const patientProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // ✅ NEW: Patient ID
    patientId: {
      type: String,
      unique: true,
    },

    // Patient Identification
    fullName: { type: String },
    gender: { type: String },
    dob: { type: Date },
    age: { type: Number },
    bloodGroup: { type: String },
    photoUrl: { type: String },

    // Contact Information
    mobile: { type: String },
    alternateContact: { type: String },
    email: { type: String },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    pinCode: { type: String },

    // Emergency Contact
    emergencyName: { type: String },
    emergencyRelationship: { type: String },
    emergencyPhone: { type: String },

    // Socio-demographic
    maritalStatus: { type: String },
    educationLevel: { type: String },
    occupation: { type: String },
    annualIncome: { type: String },
    insuranceStatus: { type: String },
    insuranceProvider: { type: String },

    // Care center linkage
    htcName: { type: String },
    hematologistName: { type: String },
    hospitalName: { type: String },
    existingPatientNumber: { type: String },

    // Consent flags
    consentDataCollection: { type: Boolean, default: false },
    consentAI: { type: Boolean, default: false },
    consentVideoMonitoring: { type: Boolean, default: false },
    privacyAccepted: { type: Boolean, default: false },
    termsAccepted: { type: Boolean, default: false },
    consentTimestamp: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PatientProfile", patientProfileSchema);