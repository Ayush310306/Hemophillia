const express = require("express");
const authMiddleware = require("../middleware/auth");
const HemophiliaDetails = require("../models/HemophiliaDetails");
const PatientProfile = require("../models/PatientProfile");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const data = req.body;

    const profile = await PatientProfile.findOne({ userId: req.userId });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    // 🔥 DELETE OLD DOCUMENT (IMPORTANT)
    await HemophiliaDetails.deleteOne({ userId: req.userId });

    // 🔥 CREATE NEW CLEAN DOCUMENT
    const details = new HemophiliaDetails({
      userId: req.userId,
      patientId: profile.patientId,
      ...data,
    });

    await details.save();

    res.json({ message: "Hemophilia details saved", details });

  } catch (err) {
    console.error("Hemophilia details save error:", err);
    res.status(500).json({ message: "Failed to save hemophilia details" });
  }
});

// GET /api/hemophilia-details/summary
router.get("/summary", authMiddleware, async (req, res) => {
  try {
    const details = await HemophiliaDetails.findOne({ userId: req.userId });
    if (!details) {
      return res.status(404).json({ message: "No hemophilia details found" });
    }

    const summary = {
      type: details.type,
      severity: details.severity,
      ageAtDiagnosis: details.ageAtDiagnosis,
      currentFactorTherapy: details.currentFactorTherapy,
      jointsAffected: details.jointsAffected,
      targetJoint: details.targetJoint,
      bleedFrequency: details.bleedFrequency,
      underPhysiotherapy: details.underPhysiotherapy,
      mobilityLimitation: details.mobilityLimitation,
      // Dummy resource links as placeholders
      resources: [
        {
          label: "Hemophilia care guidelines",
          url: "https://example.com/hemophilia-care-guidelines",
        },
        {
          label: "Living with hemophilia",
          url: "https://example.com/living-with-hemophilia",
        },
      ],
    };

    res.json({ summary });
  } catch (err) {
    console.error("Hemophilia summary error:", err);
    res.status(500).json({ message: "Failed to fetch hemophilia summary" });
  }
});

module.exports = router;

