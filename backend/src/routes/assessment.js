    const express = require("express");
    const authMiddleware = require("../middleware/auth");
    const Assessment = require("../models/Assessment");
    const PatientProfile = require("../models/PatientProfile");

    const router = express.Router();

    // SAVE RESULT
    router.post("/save", authMiddleware, async (req, res) => {
    try {
        const { score, riskLevel, answers, explanation } = req.body;

        const profile = await PatientProfile.findOne({ userId: req.userId });

        if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
        }

        const assessment = new Assessment({
        userId: req.userId,
        patientId: profile.patientId,
        score,
        riskLevel,
        answers,
        explanation,
        });

        await assessment.save();

        res.json({ message: "Assessment saved" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error saving assessment" });
    }
    });

    module.exports = router;