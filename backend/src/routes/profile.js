const express = require("express");
const authMiddleware = require("../middleware/auth");
const PatientProfile = require("../models/PatientProfile");

const router = express.Router();

// POST /api/profile/consent
router.post("/consent", authMiddleware, async (req, res) => {
  try {
    const {
      consentDataCollection,
      consentAI,
      consentVideoMonitoring,
      privacyAccepted,
      termsAccepted,
    } = req.body;

    const consentTimestamp = new Date();

    let profile = await PatientProfile.findOne({ userId: req.userId });
    if (!profile) {
      profile = new PatientProfile({ userId: req.userId });
    }

    profile.consentDataCollection = !!consentDataCollection;
    profile.consentAI = !!consentAI;
    profile.consentVideoMonitoring = !!consentVideoMonitoring;
    profile.privacyAccepted = !!privacyAccepted;
    profile.termsAccepted = !!termsAccepted;
    profile.consentTimestamp = consentTimestamp;

    await profile.save();

    res.json({ message: "Consent saved", profileId: profile._id });
  } catch (err) {
    console.error("Consent save error:", err);
    res.status(500).json({ message: "Failed to save consent" });
  }
});

// POST /api/profile/patient-profile
router.post("/patient-profile", authMiddleware, async (req, res) => {
  try {
    const data = req.body;
    const generatePatientId = () => {
      return "PAT" + Math.floor(100000 + Math.random() * 900000);
    };

    const isValidIndianMobile = (v) => typeof v === "string" && /^\d{10}$/.test(v);
    const isValidPin = (v) => typeof v === "string" && /^\d{6}$/.test(v);

    // Enforce required fields server-side (optional fields do not block submission)
    const requiredChecks = [
      ["fullName", (v) => typeof v === "string" && v.trim().length > 0, "Full Name is required"],
      ["gender", (v) => typeof v === "string" && v.trim().length > 0, "Gender is required"],
      ["dob", (v) => !!v, "Date of Birth is required"],
      ["bloodGroup", (v) => typeof v === "string" && v.trim().length > 0, "Blood Group is required"],
      ["mobile", isValidIndianMobile, "Mobile Number must be exactly 10 digits"],
      ["state", (v) => typeof v === "string" && v.trim().length > 0, "State is required"],
      ["city", (v) => typeof v === "string" && v.trim().length > 0, "City is required"],
      ["pinCode", isValidPin, "PIN Code must be exactly 6 digits"],
      ["emergencyName", (v) => typeof v === "string" && v.trim().length > 0, "Emergency Contact Name is required"],
      ["emergencyRelationship", (v) => typeof v === "string" && v.trim().length > 0, "Emergency Relationship is required"],
      ["emergencyPhone", isValidIndianMobile, "Emergency Contact Number must be exactly 10 digits"],
    ];

    for (const [field, validator, message] of requiredChecks) {
      if (!validator(data[field])) {
        return res.status(400).json({ message });
      }
    }

    if (data.alternateContact && !isValidIndianMobile(data.alternateContact)) {
      return res
        .status(400)
        .json({ message: "Alternate Contact must be exactly 10 digits (if provided)" });
    }

    let profile = await PatientProfile.findOne({ userId: req.userId });
    if (!profile) {
      profile = new PatientProfile({ userId: req.userId });
    }

    Object.assign(profile, data, { userId: req.userId });
    if (!profile.patientId) {
      profile.patientId = generatePatientId();
    }

    await profile.save();

    res.json({ message: "Patient profile saved", profile });
  } catch (err) {
    console.error("Patient profile save error:", err);
    res.status(500).json({ message: "Failed to save patient profile" });
  }
});

// GET /api/profile/patient-profile
router.get("/patient-profile", authMiddleware, async (req, res) => {
  try {
    const profile = await PatientProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.json(profile);
  } catch (err) {
    console.error("Patient profile fetch error:", err);
    res.status(500).json({ message: "Failed to fetch patient profile" });
  }
});

module.exports = router;

