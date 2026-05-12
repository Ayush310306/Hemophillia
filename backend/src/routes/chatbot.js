const express = require("express");
const axios = require("axios");
const authMiddleware = require("../middleware/auth");
const ScreeningSession = require("../models/ScreeningSession");

const router = express.Router();

function computeScoreAndRisk(payload) {
  let score = 0;
  let emergencyFlag = false;
  let strongSuspicionFlag = false;

  const {
    q1EmergencySymptoms = [],
    q2BleedMinorCuts,
    q3DentalSurgeryBleeding,
    q4Bruises,
    q5MuscleSwelling,
    q6JointSwelling,
    q8JointWarmthTightness,
    q9BloodUrineStool,
    q10FamilyHistory,
    q10MaleRelativeFlag,
    q11HeavyMenstrual,
    q12PreviousTesting,
    q12FactorLow,
  } = payload;

  // STEP 1: Emergency Triage (Q1)
  if (Array.isArray(q1EmergencySymptoms) && q1EmergencySymptoms.length > 0) {
    emergencyFlag = true;
  }

  if (!emergencyFlag) {
    // STEP 2: Prolonged Bleeding Pattern
    // Q2
    if (q2BleedMinorCuts === "Never") score += 0;
    if (q2BleedMinorCuts === "Sometimes") score += 1;
    if (q2BleedMinorCuts === "Often") score += 2;

    // Q3
    if (q3DentalSurgeryBleeding === "Yes") score += 2;
    else if (q3DentalSurgeryBleeding === "Not sure") score += 1;

    // STEP 3: Bruising & Muscle Bleeds
    // Q4
    if (q4Bruises === "Never") score += 0;
    if (q4Bruises === "Sometimes") score += 1;
    if (q4Bruises === "Often") score += 2;

    // Q5
    if (q5MuscleSwelling === "Yes") score += 2;

    // STEP 4: Joint Bleeding Pattern
    // Q6 + Q8
    if (q6JointSwelling === "Yes") {
      score += 2;
      if (q8JointWarmthTightness === "Yes") {
        score += 1;
      }
    }

    // STEP 5: Blood in Urine/Stool
    if (q9BloodUrineStool === "Yes") {
      score += 2;
    }

    // STEP 6: Family History
    if (q10FamilyHistory === "Yes") score += 2;
    else if (q10FamilyHistory === "Unknown") score += 1;
    if (q10MaleRelativeFlag) {
      strongSuspicionFlag = true;
    }

    // STEP 7: Female-specific (Q11)
    if (q11HeavyMenstrual === "Yes") score += 1;

    // STEP 8: Previous Testing (Q12)
    if (q12PreviousTesting === "Yes" && q12FactorLow === "Yes") {
      strongSuspicionFlag = true;
    }
  }

  // FINAL DECISION LOGIC
  let riskLevel = "Low";
  let recommendation = "";
  const suggestedTests = [
    "Complete Blood Count (CBC)",
    "Prothrombin Time (PT/INR)",
    "Activated Partial Thromboplastin Time (aPTT)",
    "Factor VIII level",
    "Factor IX level",
  ];

  if (emergencyFlag) {
    riskLevel = "Emergency";
    recommendation =
      "URGENT MEDICAL ATTENTION REQUIRED. Please go to the nearest hospital or emergency department immediately.";
  } else {
    if (score <= 3) {
      riskLevel = "Low";
      recommendation =
        "Low likelihood of hemophilia based on your answers. If symptoms persist or worsen, please consult a doctor.";
    } else if (score >= 4 && score <= 7) {
      riskLevel = "Moderate";
      recommendation =
        "Moderate likelihood of a bleeding disorder. You should consult a hematologist and consider lab tests.";
    } else if (score >= 8) {
      riskLevel = "High";
      recommendation =
        "High likelihood of a bleeding disorder. Please visit a Hemophilia Treatment Centre or hematologist as soon as possible for full evaluation.";
    }
  }

  return {
    emergencyFlag,
    score,
    riskLevel,
    strongSuspicionFlag,
    recommendation,
    suggestedTests,
  };
}

// POST /api/chatbot/screening
router.post("/screening", authMiddleware, async (req, res) => {
  try {
    const payload = req.body || {};
    const {
      q1EmergencySymptoms = [],
      q2BleedMinorCuts,
      q3DentalSurgeryBleeding,
      q4Bruises,
      q5MuscleSwelling,
      q6JointSwelling,
      q7JointsList = [],
      q8JointWarmthTightness,
      q9BloodUrineStool,
      q10FamilyHistory,
      q10MaleRelativeFlag = false,
      q11HeavyMenstrual,
      q12PreviousTesting,
      q12FactorLow,
    } = payload;

    const {
      emergencyFlag,
      score,
      riskLevel,
      strongSuspicionFlag,
      recommendation,
      suggestedTests,
    } = computeScoreAndRisk(payload);

    const summaryParts = [];
    summaryParts.push(`Risk level: ${riskLevel}`);
    if (emergencyFlag) {
      summaryParts.push("Emergency symptoms present.");
    }
    if (q2BleedMinorCuts && q2BleedMinorCuts !== "Never") {
      summaryParts.push(`Prolonged bleeding after minor cuts: ${q2BleedMinorCuts}.`);
    }
    if (q3DentalSurgeryBleeding && q3DentalSurgeryBleeding !== "No") {
      summaryParts.push(
        `Bleeding after dental/surgery: ${q3DentalSurgeryBleeding}.`
      );
    }
    if (q4Bruises && q4Bruises !== "Never") {
      summaryParts.push(`Bruising tendency: ${q4Bruises}.`);
    }
    if (q6JointSwelling === "Yes") {
      summaryParts.push("History of joint swelling without significant trauma.");
    }
    if (q9BloodUrineStool === "Yes") {
      summaryParts.push("History of blood in urine or stool.");
    }
    if (q10FamilyHistory && q10FamilyHistory !== "No") {
      summaryParts.push(`Family history of bleeding disorder: ${q10FamilyHistory}.`);
    }
    if (strongSuspicionFlag) {
      summaryParts.push("Additional strong suspicion factors present (family/genetic testing).");
    }

    const summaryText = summaryParts.join(" ");

    const session = await ScreeningSession.create({
      userId: req.userId,
      q1EmergencySymptoms,
      q2BleedMinorCuts,
      q3DentalSurgeryBleeding,
      q4Bruises,
      q5MuscleSwelling,
      q6JointSwelling,
      q7JointsList,
      q8JointWarmthTightness,
      q9BloodUrineStool,
      q10FamilyHistory,
      q10MaleRelativeFlag,
      q11HeavyMenstrual,
      q12PreviousTesting,
      q12FactorLow,
      emergencyFlag,
      totalScore: score,
      riskLevel,
      strongSuspicionFlag,
      summaryText,
      recommendation,
      suggestedTests,
    });

    res.status(201).json({
      id: session._id,
      emergencyFlag,
      totalScore: score,
      riskLevel,
      strongSuspicionFlag,
      recommendation,
      suggestedTests,
      summaryText,
      disclaimer:
        "This chatbot provides screening guidance and does not replace medical diagnosis.",
    });
  } catch (err) {
    console.error("Chatbot screening error:", err);
    res.status(500).json({ message: "Failed to process screening" });
  }
});

// GET /api/chatbot/screening/:id
router.get("/screening/:id", authMiddleware, async (req, res) => {
  try {
    const session = await ScreeningSession.findOne({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!session) {
      return res.status(404).json({ message: "Screening session not found" });
    }
    res.json(session);
  } catch (err) {
    console.error("Fetch screening error:", err);
    res.status(500).json({ message: "Failed to fetch screening session" });
  }
});

async function generateHemophiliaAnswer({ apiKey, promptText }) {
  const modelsToTry = [
    "gemini-2.5-flash",
    "gemini-2.5-pro",
    "gemini-3-flash-preview",
    "gemini-3.1-pro-preview",
    "gemini-3.1-flash-lite-preview",
  ];

  let lastError = null;

  for (const model of modelsToTry) {
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) +
      ":generateContent?key=" +
      encodeURIComponent(apiKey);

    try {
      const response = await axios.post(url, {
        contents: [
          {
            role: "user",
            parts: [{ text: promptText }],
          },
        ],
      });

      const candidate = response.data?.candidates?.[0];
      const parts = candidate?.content?.parts || [];
      const answerText = parts.map((p) => p.text || "").join(" ").trim();

      if (answerText) return { answerText, modelUsed: model };

      lastError = new Error("Empty response from model: " + model);
    } catch (err) {
      const status = err?.response?.status;
      const apiStatus = err?.response?.data?.error?.status;

      // If the model isn't available for this key/project, try the next.
      if (status === 404 || apiStatus === "NOT_FOUND") {
        lastError = err;
        continue;
      }

      throw err;
    }
  }

  const e = new Error("No available Gemini model found for this API key.");
  e.cause = lastError;
  throw e;
}

// POST /api/chatbot/ask-hemophilia
// Educational Q&A powered by Gemini, limited to hemophilia topics.
router.post("/ask-hemophilia", authMiddleware, async (req, res) => {
  try {
    const { question } = req.body || {};
    if (!question || typeof question !== "string") {
      return res.status(400).json({ message: "Question is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res
        .status(500)
        .json({ message: "AI service is not configured. Please try later." });
    }

    const systemPrompt =
      "You are a medical information assistant specialized in hemophilia and inherited bleeding disorders. " +
      "Only answer questions that are clearly related to hemophilia, bleeding disorders, or this app's screening and care guidance. " +
      "If a question is outside this scope, politely say you can only answer questions about hemophilia and recommend consulting a doctor for other topics. " +
      "Base your answers strictly on information from verified, reputable sources such as the World Federation of Hemophilia (WFH), " +
      "the World Health Organization (WHO), the Centers for Disease Control and Prevention (CDC), and peer‑reviewed hematology guidelines. " +
      "If you are not reasonably confident about something, explicitly say you are not sure and advise the user to speak to a hematologist or specialist. " +
      "Use clear, plain language suitable for patients and caregivers. Keep answers concise (no more than three short paragraphs). " +
      "Where appropriate, refer to the type of source (for example: 'According to WFH guidelines' or 'Based on CDC information'), " +
      "but do not invent specific article titles, authors, or URLs.";

    const promptText =
      systemPrompt +
      "\n\nUser question about hemophilia:\n\n" +
      question.trim() +
      "\n\nRemember: answer only if it is about hemophilia or bleeding disorders; otherwise, say it is out of scope.";

    const { answerText, modelUsed } = await generateHemophiliaAnswer({
      apiKey,
      promptText,
    });

    res.json({
      answer: answerText,
      model: modelUsed,
      disclaimer:
        "This AI answer is for hemophilia education only and does not replace diagnosis or treatment from a qualified medical professional.",
    });
  } catch (err) {
    console.error("Gemini hemophilia Q&A error:", err.response?.data || err);
    res
      .status(500)
      .json({ message: "Failed to get an answer from the AI service." });
  }
});

module.exports = router;

