import React, { useState } from "react";

type DiagnosticStatus = "diagnosed" | "not_diagnosed" | "unsure" | null;

type KnownHemophiliaForm = {
  type: "A" | "B" | "C" | "Unknown";
  severity: "Mild" | "Moderate" | "Severe" | "Unknown";
  ageAtDiagnosis: string;
  jointsAffected: string[];
  targetJoint: string;
  prophylaxis: "Yes" | "No";
  onDemand: "Yes" | "No";
  physiotherapy: "Yes" | "No";
  mobilityLimitation: "None" | "Mild" | "Moderate" | "Severe";
};

type SymptomAnswers = {
  emergencyFlag: boolean;
  prolongedBleeding: "Never" | "Sometimes" | "Often" | null;
  postProcedureBleeding: "Yes" | "No" | "NotSure" | null;
  easyBruising: "Never" | "Sometimes" | "Often" | null;
  muscleSwelling: "Yes" | "No" | null;
  jointSwelling: "Yes" | "No" | null;
  jointsList: string[];
  jointWarmth: "Yes" | "No" | null;
  bloodInUrineOrStool: "Yes" | "No" | null;
  familyHistory: "Yes" | "No" | "Unknown" | null;
  maleRelativeAffected: "Yes" | "No" | null;
  heavyMenstrualBleeding: "Yes" | "No" | null;
  previousTesting: "Yes" | "No" | null;
  lowFactorReported: "Yes" | "No" | null;
};

type RiskLevel = "Low" | "Moderate" | "High";

type QnAEntry = {
  patterns: string[];
  answer: string;
};

type ChatStep =
  | "welcome"
  | "diagnosticStatus"
  | "knownForm"
  | "knownSummary"
  | "triageEmergency"
  | "symptomFlow"
  | "screeningSummary";

const initialKnownForm: KnownHemophiliaForm = {
  type: "B",
  severity: "Moderate",
  ageAtDiagnosis: "",
  jointsAffected: [],
  targetJoint: "",
  prophylaxis: "No",
  onDemand: "Yes",
  physiotherapy: "No",
  mobilityLimitation: "None"
};

const initialSymptomAnswers: SymptomAnswers = {
  emergencyFlag: false,
  prolongedBleeding: null,
  postProcedureBleeding: null,
  easyBruising: null,
  muscleSwelling: null,
  jointSwelling: null,
  jointsList: [],
  jointWarmth: null,
  bloodInUrineOrStool: null,
  familyHistory: null,
  maleRelativeAffected: null,
  heavyMenstrualBleeding: null,
  previousTesting: null,
  lowFactorReported: null
};

function calculateRisk(answers: SymptomAnswers): { risk: RiskLevel; score: number; strongSuspicion: boolean } {
  if (answers.emergencyFlag) {
    return { risk: "High", score: 0, strongSuspicion: true };
  }

  let score = 0;

  if (answers.prolongedBleeding === "Sometimes") score += 1;
  if (answers.prolongedBleeding === "Often") score += 2;

  if (answers.postProcedureBleeding === "Yes") score += 2;
  if (answers.postProcedureBleeding === "NotSure") score += 1;

  if (answers.easyBruising === "Sometimes") score += 1;
  if (answers.easyBruising === "Often") score += 2;

  if (answers.muscleSwelling === "Yes") score += 2;

  if (answers.jointSwelling === "Yes") {
    score += 2;
    if (answers.jointWarmth === "Yes") score += 1;
  }

  if (answers.bloodInUrineOrStool === "Yes") score += 2;

  if (answers.familyHistory === "Yes") score += 2;
  if (answers.familyHistory === "Unknown") score += 1;

  if (answers.heavyMenstrualBleeding === "Yes") score += 1;

  let strongSuspicion = false;
  if (answers.previousTesting === "Yes" && answers.lowFactorReported === "Yes") {
    strongSuspicion = true;
  }

  let risk: RiskLevel = "Low";
  if (score >= 8) risk = "High";
  else if (score >= 4) risk = "Moderate";

  if (strongSuspicion && risk !== "High") {
    risk = "High";
  }

  return { risk, score, strongSuspicion };
}

export const HemophiliaChatbot: React.FC = () => {
  const [step, setStep] = useState<ChatStep>("welcome");
  const [diagnosticStatus, setDiagnosticStatus] = useState<DiagnosticStatus>(null);
  const [knownForm, setKnownForm] = useState<KnownHemophiliaForm>(initialKnownForm);
  const [symptomAnswers, setSymptomAnswers] = useState<SymptomAnswers>(initialSymptomAnswers);
  const [freeTextQuestion, setFreeTextQuestion] = useState("");
  const [freeTextAnswer, setFreeTextAnswer] = useState<string | null>(null);

  const qnaKnowledgeBase: QnAEntry[] = [
    {
      patterns: ["what is hemophilia", "what is haemophilia"],
      answer:
        "Hemophilia is an inherited bleeding disorder where one of the clotting factors (often Factor VIII or IX) is missing or very low. This makes bleeding last longer than usual, especially into joints and muscles."
    },
    {
      patterns: ["types of hemophilia", "type of hemophilia"],
      answer:
        "The main types are Hemophilia A (low Factor VIII) and Hemophilia B (low Factor IX). Hemophilia C is less common and involves Factor XI. Severity is usually classified as mild, moderate, or severe based on factor level."
    },
    {
      patterns: ["symptom", "signs", "how do i know"],
      answer:
        "Typical symptoms include prolonged bleeding after cuts or surgery, easy bruising, joint or muscle bleeds, swelling, warmth and pain in joints, and sometimes blood in urine or stool. Any of these warrant evaluation by a hematologist."
    },
    {
      patterns: ["physical activity", "exercise", "sport", "gym", "workout"],
      answer:
        "For most people with Hemophilia, low‑impact activities like walking, swimming, cycling, yoga and stretching are encouraged to keep joints and muscles strong. High‑impact contact sports such as football, boxing or wrestling usually need to be avoided unless your specialist team specifically clears them and adequate factor cover is in place."
    },
    {
      patterns: ["can i run", "can i play", "can i do sports"],
      answer:
        "Running on even ground and non‑contact sports may be possible for some people with mild Hemophilia if joints are healthy and factor protection is adequate. Full‑contact or collision sports are generally avoided. Any sports plan should be discussed with your Hemophilia Treatment Centre so they can advise on joint status and factor dosing."
    },
    {
      patterns: ["diet", "food", "eat", "nutrition"],
      answer:
        "There is no special Hemophilia diet, but a balanced diet that maintains a healthy weight is important to reduce joint stress. Aim for fruits, vegetables, whole grains, adequate protein, and limited sugary drinks and highly processed foods. If you are overweight, gradual weight reduction can improve joint health and mobility."
    },
    {
      patterns: ["joint pain", "target joint", "arthropathy"],
      answer:
        "Repeated joint bleeds can lead to a 'target joint' with chronic pain and stiffness. Regular physiotherapy, muscle‑strengthening exercises, and optimizing prophylactic factor therapy are important. Avoid sudden heavy loads on the affected joint and discuss long‑term joint protection and pain control with your care team."
    },
    {
      patterns: ["when to see", "when should i see", "see a doctor", "see doctor", "hematologist"],
      answer:
        "You should see a hematologist or Hemophilia Treatment Centre if you have unexplained prolonged bleeding, recurrent joint or muscle swelling, a strong family history of bleeding problems, or have been told that your clotting tests are abnormal. Sudden severe symptoms or head injury always need urgent emergency care."
    },
    {
      patterns: ["factor viii", "factor ix", "low factor"],
      answer:
        "Low Factor VIII suggests Hemophilia A and low Factor IX suggests Hemophilia B. The exact level of the factor helps decide whether your condition is mild, moderate or severe and guides how often you may need factor replacement or prophylaxis."
    },
    {
      patterns: ["inherit", "genetic", "family", "my children"],
      answer:
        "Hemophilia is usually inherited in an X‑linked pattern. Women can be carriers and pass the condition to sons, while daughters may become carriers. Genetic counselling can explain your own family risk and options for testing other relatives."
    },
    {
      patterns: ["surgery", "operation", "dental", "tooth", "extraction"],
      answer:
        "Any surgery or dental extraction in someone with Hemophilia must be planned with a hematologist or treatment centre. Factor levels are usually raised before and sometimes after the procedure, and local measures like tranexamic acid or special mouth rinses may be used to reduce bleeding."
    },
    {
      patterns: ["inhibitor", "antibody", "does not work"],
      answer:
        "Some people with Hemophilia develop inhibitors—antibodies that make standard factor VIII or IX treatment less effective. If bleeds do not respond as expected to usual factor doses, your team may test for inhibitors and use bypassing agents or other specialised treatments."
    },
    {
      patterns: ["pregnancy", "woman", "carrier", "period", "menstruation"],
      answer:
        "Women who carry Hemophilia can themselves have low factor levels and heavy periods. They should be followed by a team familiar with bleeding disorders, especially during pregnancy, delivery and any gynecologic procedures. Treatment can include factor replacement and medicines that reduce menstrual bleeding."
    }
  ];

  const handleFreeTextAsk = () => {
    const question = freeTextQuestion.trim().toLowerCase();
    if (!question) {
      setFreeTextAnswer(
        "Hemophilia is a lifelong bleeding disorder caused by low levels of clotting factors, most often Factor VIII (Hemophilia A) or Factor IX (Hemophilia B). Typical issues include prolonged bleeding, joint or muscle bleeds and easy bruising. You can ask about symptoms, activity, diet, treatment or family risk, and I will summarise general guidance for you."
      );
      return;
    }

    const match = qnaKnowledgeBase.find((entry) =>
      entry.patterns.some((p) => question.includes(p))
    );

    if (match) {
      setFreeTextAnswer(match.answer);
      return;
    }

    const generic =
      "Based on your question, general guidance for people with Hemophilia is to avoid activities that cause repeated joint injuries, maintain a healthy weight and muscle strength, and seek medical review for any new or persistent bleeding, joint swelling, severe pain, head injury or blood in urine/stool. Family members with possible bleeding problems should also be assessed. Your hematologist or Hemophilia Treatment Centre can apply these principles to your exact situation.";

    setFreeTextAnswer(generic);
  };

  const { risk, score, strongSuspicion } = calculateRisk(symptomAnswers);

  const resetAll = () => {
    setStep("welcome");
    setDiagnosticStatus(null);
    setKnownForm(initialKnownForm);
    setSymptomAnswers(initialSymptomAnswers);
    setFreeTextQuestion("");
    setFreeTextAnswer(null);
  };

  const renderWelcome = () => (
    <section className="card">
      <h2>Your Care Recommendations</h2>
      <p className="card-lead">
        This tool provides AI-assisted screening and guidance related to Hemophilia. It does not replace
        medical diagnosis.
      </p>
      <button className="primary-btn" onClick={() => setStep("diagnosticStatus")}>
        Get Started
      </button>
    </section>
  );

  const renderDiagnosticStatus = () => (
    <section className="card">
      <h2>Diagnostic Awareness Status</h2>
      <p>Have you been previously diagnosed with Hemophilia by a medical professional?</p>
      <div className="button-row">
        <button
          className="outline-btn"
          onClick={() => {
            setDiagnosticStatus("diagnosed");
            setStep("knownForm");
          }}
        >
          Yes – Diagnosed
        </button>
        <button
          className="outline-btn"
          onClick={() => {
            setDiagnosticStatus("not_diagnosed");
            setStep("triageEmergency");
          }}
        >
          No – Not Diagnosed
        </button>
        <button
          className="outline-btn"
          onClick={() => {
            setDiagnosticStatus("unsure");
            setStep("triageEmergency");
          }}
        >
          Unsure
        </button>
      </div>
    </section>
  );

  const updateKnownFormField = <K extends keyof KnownHemophiliaForm>(key: K, value: KnownHemophiliaForm[K]) => {
    setKnownForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleJoint = (joint: string) => {
    setKnownForm((prev) => {
      const exists = prev.jointsAffected.includes(joint);
      return {
        ...prev,
        jointsAffected: exists
          ? prev.jointsAffected.filter((j) => j !== joint)
          : [...prev.jointsAffected, joint]
      };
    });
  };

  const renderKnownForm = () => (
    <section className="card">
      <h2>Clinical Classification</h2>
      <div className="form-grid">
        <label>
          <span>Type of Hemophilia</span>
          <select
            value={knownForm.type}
            onChange={(e) => updateKnownFormField("type", e.target.value as KnownHemophiliaForm["type"])}
          >
            <option value="A">Hemophilia A</option>
            <option value="B">Hemophilia B</option>
            <option value="C">Hemophilia C</option>
            <option value="Unknown">Unknown</option>
          </select>
        </label>
        <label>
          <span>Severity</span>
          <select
            value={knownForm.severity}
            onChange={(e) =>
              updateKnownFormField("severity", e.target.value as KnownHemophiliaForm["severity"])
            }
          >
            <option value="Mild">Mild</option>
            <option value="Moderate">Moderate</option>
            <option value="Severe">Severe</option>
            <option value="Unknown">Unknown</option>
          </select>
        </label>
        <label>
          <span>Age at Diagnosis</span>
          <input
            type="text"
            placeholder="e.g. 5 years"
            value={knownForm.ageAtDiagnosis}
            onChange={(e) => updateKnownFormField("ageAtDiagnosis", e.target.value)}
          />
        </label>
      </div>

      <h3>Treatment Profile</h3>
      <div className="form-grid">
        <label>
          <span>Prophylaxis therapy</span>
          <select
            value={knownForm.prophylaxis}
            onChange={(e) =>
              updateKnownFormField("prophylaxis", e.target.value as KnownHemophiliaForm["prophylaxis"])
            }
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </label>
        <label>
          <span>On-demand treatment</span>
          <select
            value={knownForm.onDemand}
            onChange={(e) =>
              updateKnownFormField("onDemand", e.target.value as KnownHemophiliaForm["onDemand"])
            }
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </label>
      </div>

      <h3>Bleeding Pattern</h3>
      <div className="chip-group">
        {["Knee", "Ankle", "Elbow", "Shoulder", "Hip", "Wrist"].map((joint) => {
          const active = knownForm.jointsAffected.includes(joint);
          return (
            <button
              key={joint}
              type="button"
              className={`chip ${active ? "chip-active" : ""}`}
              onClick={() => toggleJoint(joint)}
            >
              {joint}
            </button>
          );
        })}
      </div>
      <label className="mt-sm">
        <span>Target joint (if any)</span>
        <input
          type="text"
          placeholder="e.g. Right knee"
          value={knownForm.targetJoint}
          onChange={(e) => updateKnownFormField("targetJoint", e.target.value)}
        />
      </label>

      <h3>Physiotherapy &amp; Mobility</h3>
      <div className="form-grid">
        <label>
          <span>Currently under physiotherapy?</span>
          <select
            value={knownForm.physiotherapy}
            onChange={(e) =>
              updateKnownFormField("physiotherapy", e.target.value as KnownHemophiliaForm["physiotherapy"])
            }
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </label>
        <label>
          <span>Mobility limitation</span>
          <select
            value={knownForm.mobilityLimitation}
            onChange={(e) =>
              updateKnownFormField(
                "mobilityLimitation",
                e.target.value as KnownHemophiliaForm["mobilityLimitation"]
              )
            }
          >
            <option value="None">None</option>
            <option value="Mild">Mild</option>
            <option value="Moderate">Moderate</option>
            <option value="Severe">Severe</option>
          </select>
        </label>
      </div>

      <div className="button-row mt-lg">
        <button className="secondary-btn" onClick={resetAll}>
          Start Over
        </button>
        <button className="primary-btn" onClick={() => setStep("knownSummary")}>
          Save &amp; Generate Recommendation
        </button>
      </div>
    </section>
  );

  const renderKnownSummary = () => {
    const isHigherRiskSeverity = knownForm.severity === "Moderate" || knownForm.severity === "Severe";
    const hasTargetJoint = knownForm.targetJoint.trim().length > 0 || knownForm.jointsAffected.length > 0;
    const mobilityConcern =
      knownForm.mobilityLimitation === "Moderate" || knownForm.mobilityLimitation === "Severe";

    return (
      <section className="card">
        <h2>Your Care Recommendations</h2>
        <p className="badge">Known Hemophilia – Profile Based</p>

        <div className="summary-grid">
          <div>
            <h3>Summary</h3>
            <p>
              Type: <strong>Hemophilia {knownForm.type}</strong>
            </p>
            <p>
              Severity: <strong>{knownForm.severity}</strong>
            </p>
            {knownForm.ageAtDiagnosis && (
              <p>
                Age at diagnosis: <strong>{knownForm.ageAtDiagnosis}</strong>
              </p>
            )}
          </div>
          <div>
            <h3>Joints &amp; Mobility</h3>
            <p>
              Joints affected:{" "}
              <strong>{knownForm.jointsAffected.length ? knownForm.jointsAffected.join(", ") : "None noted"}</strong>
            </p>
            {knownForm.targetJoint && (
              <p>
                Target joint: <strong>{knownForm.targetJoint}</strong>
              </p>
            )}
            <p>
              Mobility limitation: <strong>{knownForm.mobilityLimitation}</strong>
            </p>
          </div>
        </div>

        <h3>Immediate Action Plan</h3>
        <ul className="recommendation-list">
          {isHigherRiskSeverity ? (
            <li>
              Your profile suggests <strong>{knownForm.severity.toLowerCase()} severity</strong>. Discuss{" "}
              <strong>regular prophylactic factor therapy</strong> with your hematologist if not already on it.
            </li>
          ) : (
            <li>
              For <strong>mild severity</strong>, ensure you have a clear <strong>on-demand treatment</strong> plan for
              bleeds and procedures.
            </li>
          )}
          {hasTargetJoint && (
            <li>
              Because joint involvement is reported, consider a <strong>structured physiotherapy program</strong> and{" "}
              <strong>joint-protection strategies</strong>.
            </li>
          )}
          {mobilityConcern && (
            <li>
              Mobility limitations suggest a need for <strong>multidisciplinary review</strong> (hematology,
              physiotherapy, orthopedics).
            </li>
          )}
          {knownForm.prophylaxis === "No" && isHigherRiskSeverity && (
            <li>
              Not being on prophylaxis with moderate/severe disease may increase bleed risk;{" "}
              <strong>review prophylaxis eligibility</strong> at your Hemophilia Treatment Centre.
            </li>
          )}
        </ul>

        <h3>Daily Activity Guidance</h3>
        <ul className="recommendation-list">
          <li>
            Prefer <strong>low-impact activities</strong> such as walking, swimming, and cycling; avoid high-impact
            contact sports unless cleared by your care team.
          </li>
          <li>
            Monitor joints for <strong>new pain, warmth, or swelling</strong>, especially in any target joints.
          </li>
          <li>
            Maintain a written record of <strong>bleeding episodes and factor usage</strong> to share at clinic visits.
          </li>
        </ul>

        <p className="disclaimer">
          This guidance is for support and education only. Please review these recommendations with your hematologist
          or Hemophilia Treatment Centre.
        </p>

        <div className="button-row mt-lg">
          <button className="secondary-btn" onClick={resetAll}>
            Start New Assessment
          </button>
        </div>
      </section>
    );
  };

  const updateSymptom = <K extends keyof SymptomAnswers>(key: K, value: SymptomAnswers[K]) => {
    setSymptomAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const toggleJointSymptom = (joint: string) => {
    setSymptomAnswers((prev) => {
      const exists = prev.jointsList.includes(joint);
      const jointsList = exists ? prev.jointsList.filter((j) => j !== joint) : [...prev.jointsList, joint];
      return { ...prev, jointsList };
    });
  };

  const renderEmergencyTriage = () => (
    <section className="card">
      <h2>Emergency Screening</h2>
      <p>Are you currently experiencing any of the following?</p>
      <ul className="bullet-list">
        <li>Head injury with headache, vomiting, or confusion</li>
        <li>Severe bleeding not stopping after 20 minutes</li>
        <li>Blood in vomit or black stools</li>
        <li>Severe joint swelling with inability to move a limb</li>
      </ul>
      <div className="button-row">
        <button
          className="danger-btn"
          onClick={() => {
            updateSymptom("emergencyFlag", true);
            setStep("screeningSummary");
          }}
        >
          Yes – I have any of these
        </button>
        <button
          className="primary-btn"
          onClick={() => {
            updateSymptom("emergencyFlag", false);
            setStep("symptomFlow");
          }}
        >
          No – Continue Assessment
        </button>
      </div>
    </section>
  );

  const renderSymptomFlow = () => (
    <section className="card chatbot-card">
      <h2>Symptom Self-Assessment</h2>
      <div className="chat-window">
        <div className="chat-message bot">
          <p>
            Let&apos;s go through a few questions to understand your bleeding pattern. Tap an option that best describes
            you.
          </p>
        </div>

        <div className="chat-block">
          <div className="chat-message bot">
            <p>Do you bleed longer than others after minor cuts?</p>
          </div>
          <div className="chip-group">
            {["Never", "Sometimes", "Often"].map((opt) => (
              <button
                key={opt}
                type="button"
                className={`chip ${symptomAnswers.prolongedBleeding === opt ? "chip-active" : ""}`}
                onClick={() =>
                  updateSymptom("prolongedBleeding", opt as SymptomAnswers["prolongedBleeding"])
                }
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="chat-block">
          <div className="chat-message bot">
            <p>Do you have excess bleeding after dental procedures, surgery, or stitches?</p>
          </div>
          <div className="chip-group">
            <button
              type="button"
              className={`chip ${
                symptomAnswers.postProcedureBleeding === "Yes" ? "chip-active" : ""
              }`}
              onClick={() => updateSymptom("postProcedureBleeding", "Yes")}
            >
              Yes
            </button>
            <button
              type="button"
              className={`chip ${
                symptomAnswers.postProcedureBleeding === "No" ? "chip-active" : ""
              }`}
              onClick={() => updateSymptom("postProcedureBleeding", "No")}
            >
              No
            </button>
            <button
              type="button"
              className={`chip ${
                symptomAnswers.postProcedureBleeding === "NotSure" ? "chip-active" : ""
              }`}
              onClick={() => updateSymptom("postProcedureBleeding", "NotSure")}
            >
              Not sure
            </button>
          </div>
        </div>

        <div className="chat-block">
          <div className="chat-message bot">
            <p>Do you get large or deep bruises easily?</p>
          </div>
          <div className="chip-group">
            {["Never", "Sometimes", "Often"].map((opt) => (
              <button
                key={opt}
                type="button"
                className={`chip ${symptomAnswers.easyBruising === opt ? "chip-active" : ""}`}
                onClick={() => updateSymptom("easyBruising", opt as SymptomAnswers["easyBruising"])}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="chat-block">
          <div className="chat-message bot">
            <p>Have you had deep muscle swelling without a major injury?</p>
          </div>
          <div className="chip-group">
            <button
              type="button"
              className={`chip ${symptomAnswers.muscleSwelling === "Yes" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("muscleSwelling", "Yes")}
            >
              Yes
            </button>
            <button
              type="button"
              className={`chip ${symptomAnswers.muscleSwelling === "No" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("muscleSwelling", "No")}
            >
              No
            </button>
          </div>
        </div>

        <div className="chat-block">
          <div className="chat-message bot">
            <p>Do your joints swell repeatedly without a significant injury?</p>
          </div>
          <div className="chip-group">
            <button
              type="button"
              className={`chip ${symptomAnswers.jointSwelling === "Yes" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("jointSwelling", "Yes")}
            >
              Yes
            </button>
            <button
              type="button"
              className={`chip ${symptomAnswers.jointSwelling === "No" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("jointSwelling", "No")}
            >
              No
            </button>
          </div>
          {symptomAnswers.jointSwelling === "Yes" && (
            <>
              <div className="chat-message bot">
                <p>Which joints are usually affected?</p>
              </div>
              <div className="chip-group">
                {["Knee", "Ankle", "Elbow", "Shoulder", "Hip", "Wrist"].map((joint) => {
                  const active = symptomAnswers.jointsList.includes(joint);
                  return (
                    <button
                      key={joint}
                      type="button"
                      className={`chip ${active ? "chip-active" : ""}`}
                      onClick={() => toggleJointSymptom(joint)}
                    >
                      {joint}
                    </button>
                  );
                })}
              </div>
              <div className="chat-message bot">
                <p>During these episodes, do you notice warmth, tightness, or reduced movement?</p>
              </div>
              <div className="chip-group">
                <button
                  type="button"
                  className={`chip ${symptomAnswers.jointWarmth === "Yes" ? "chip-active" : ""}`}
                  onClick={() => updateSymptom("jointWarmth", "Yes")}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className={`chip ${symptomAnswers.jointWarmth === "No" ? "chip-active" : ""}`}
                  onClick={() => updateSymptom("jointWarmth", "No")}
                >
                  No
                </button>
              </div>
            </>
          )}
        </div>

        <div className="chat-block">
          <div className="chat-message bot">
            <p>Have you ever noticed blood in your urine or stool?</p>
          </div>
          <div className="chip-group">
            <button
              type="button"
              className={`chip ${symptomAnswers.bloodInUrineOrStool === "Yes" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("bloodInUrineOrStool", "Yes")}
            >
              Yes
            </button>
            <button
              type="button"
              className={`chip ${symptomAnswers.bloodInUrineOrStool === "No" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("bloodInUrineOrStool", "No")}
            >
              No
            </button>
          </div>
        </div>

        <div className="chat-block">
          <div className="chat-message bot">
            <p>Does anyone in your family have Hemophilia or a known bleeding disorder?</p>
          </div>
          <div className="chip-group">
            <button
              type="button"
              className={`chip ${symptomAnswers.familyHistory === "Yes" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("familyHistory", "Yes")}
            >
              Yes
            </button>
            <button
              type="button"
              className={`chip ${symptomAnswers.familyHistory === "No" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("familyHistory", "No")}
            >
              No
            </button>
            <button
              type="button"
              className={`chip ${symptomAnswers.familyHistory === "Unknown" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("familyHistory", "Unknown")}
            >
              Not sure
            </button>
          </div>
          {symptomAnswers.familyHistory === "Yes" && (
            <>
              <div className="chat-message bot">
                <p>Is any affected relative male?</p>
              </div>
              <div className="chip-group">
                <button
                  type="button"
                  className={`chip ${
                    symptomAnswers.maleRelativeAffected === "Yes" ? "chip-active" : ""
                  }`}
                  onClick={() => updateSymptom("maleRelativeAffected", "Yes")}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className={`chip ${
                    symptomAnswers.maleRelativeAffected === "No" ? "chip-active" : ""
                  }`}
                  onClick={() => updateSymptom("maleRelativeAffected", "No")}
                >
                  No
                </button>
              </div>
            </>
          )}
        </div>

        <div className="chat-block">
          <div className="chat-message bot">
            <p>Have you ever had tests for your blood clotting factors (like Factor VIII or IX)?</p>
          </div>
          <div className="chip-group">
            <button
              type="button"
              className={`chip ${symptomAnswers.previousTesting === "Yes" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("previousTesting", "Yes")}
            >
              Yes
            </button>
            <button
              type="button"
              className={`chip ${symptomAnswers.previousTesting === "No" ? "chip-active" : ""}`}
              onClick={() => updateSymptom("previousTesting", "No")}
            >
              No / Not sure
            </button>
          </div>
          {symptomAnswers.previousTesting === "Yes" && (
            <>
              <div className="chat-message bot">
                <p>Were you told that Factor VIII or IX levels were low?</p>
              </div>
              <div className="chip-group">
                <button
                  type="button"
                  className={`chip ${symptomAnswers.lowFactorReported === "Yes" ? "chip-active" : ""}`}
                  onClick={() => updateSymptom("lowFactorReported", "Yes")}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className={`chip ${symptomAnswers.lowFactorReported === "No" ? "chip-active" : ""}`}
                  onClick={() => updateSymptom("lowFactorReported", "No")}
                >
                  No / Not sure
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="button-row mt-lg">
        <button className="secondary-btn" onClick={resetAll}>
          Start Over
        </button>
        <button className="primary-btn" onClick={() => setStep("screeningSummary")}>
          View Screening Result
        </button>
      </div>
    </section>
  );

  const renderScreeningSummary = () => {
    if (symptomAnswers.emergencyFlag) {
      return (
        <section className="card">
          <h2>Urgent Medical Attention Required</h2>
          <p className="card-lead">
            Your answers suggest possible emergency symptoms. Please seek immediate care at the nearest hospital or
            emergency department.
          </p>
          <ul className="recommendation-list">
            <li>Do not delay if symptoms worsen, especially after an injury or if you feel unwell.</li>
            <li>
              If available, contact your <strong>Hemophilia Treatment Centre or hematologist</strong> while arranging
              emergency care.
            </li>
          </ul>
          <p className="disclaimer">
            This tool cannot handle emergencies or provide real-time medical advice.
          </p>
          <div className="button-row mt-lg">
            <button className="secondary-btn" onClick={resetAll}>
              Start New Assessment
            </button>
          </div>
        </section>
      );
    }

    const tests =
      risk === "Low"
        ? "No specific tests suggested from this screening alone, but consult a doctor if symptoms persist."
        : "Discuss tests such as CBC, PT/INR, aPTT, and specific factor levels (Factor VIII and IX) with a hematologist.";

    return (
      <section className="card">
        <h2>Your Screening Outcome</h2>
        <p className="badge">Symptom-Based Screening</p>
        <p className="risk-line">
          Overall likelihood of a bleeding disorder: <span className={`risk-tag risk-${risk.toLowerCase()}`}>{risk}</span>
        </p>
        <p>
          Risk score: <strong>{score}</strong> (0–3 = Low, 4–7 = Moderate, 8+ = High)
        </p>
        {strongSuspicion && (
          <p className="highlight">
            Previous testing with low factor levels increases suspicion. Please seek formal hematology evaluation.
          </p>
        )}

        <h3>Recommended Next Steps</h3>
        <ul className="recommendation-list">
          {risk === "Low" && (
            <>
              <li>
                Your answers suggest a <strong>low likelihood</strong> of Hemophilia based on this limited screening.
              </li>
              <li>
                If symptoms continue or worsen, schedule an appointment with your doctor or a hematologist for further
                review.
              </li>
            </>
          )}
          {risk === "Moderate" && (
            <>
              <li>
                Your results indicate a <strong>moderate likelihood</strong> of a bleeding disorder.
              </li>
              <li>
                Arrange an appointment with a <strong>hematologist or Hemophilia Treatment Centre</strong> for formal
                evaluation.
              </li>
            </>
          )}
          {risk === "High" && (
            <>
              <li>
                Your pattern of symptoms suggests a <strong>high likelihood</strong> of a bleeding disorder such as
                Hemophilia.
              </li>
              <li>
                Please seek <strong>urgent evaluation</strong> at a Hemophilia Treatment Centre or hematology clinic.
              </li>
            </>
          )}
          <li>{tests}</li>
        </ul>

        <p className="disclaimer">
          This chatbot provides screening guidance and does not replace medical diagnosis. Always discuss results and
          next steps with a qualified healthcare professional.
        </p>

        <div className="button-row mt-lg">
          <button className="secondary-btn" onClick={resetAll}>
            Start New Assessment
          </button>
        </div>
      </section>
    );
  };

  let content: React.ReactNode;
  if (step === "welcome") content = renderWelcome();
  else if (step === "diagnosticStatus") content = renderDiagnosticStatus();
  else if (step === "knownForm") content = renderKnownForm();
  else if (step === "knownSummary") content = renderKnownSummary();
  else if (step === "triageEmergency") content = renderEmergencyTriage();
  else if (step === "symptomFlow") content = renderSymptomFlow();
  else content = renderScreeningSummary();

  return (
    <div className="layout">
      <div className="layout-sidebar">
        <section className="card info-card">
          <h2>About this tool</h2>
          <p>
            This rule-based chatbot combines your answers with established Hemophilia screening logic to provide
            structured recommendations.
          </p>
          <ul className="bullet-list">
            <li>Start with your diagnostic awareness status.</li>
            <li>If already diagnosed, record key clinical details and generate tailored guidance.</li>
            <li>If not diagnosed or unsure, complete a symptom screening and view your risk level.</li>
          </ul>
        </section>
      </div>
      <div className="layout-main">
        {content}
        <section className="card mt-lg">
          <h2>Ask about Hemophilia</h2>
          <p className="card-lead">
            You can ask general questions about Hemophilia, physical activity, diet, or when to seek specialist care.
          </p>
          <div className="form-grid">
            <label>
              <span>Your question</span>
              <input
                type="text"
                placeholder="e.g. What activities are safe if I have moderate Hemophilia B?"
                value={freeTextQuestion}
                onChange={(e) => setFreeTextQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleFreeTextAsk();
                  }
                }}
              />
            </label>
          </div>
          <div className="button-row mt-sm">
            <button className="primary-btn" onClick={handleFreeTextAsk}>
              Ask
            </button>
            <button
              className="secondary-btn"
              type="button"
              onClick={() => {
                setFreeTextQuestion("");
                setFreeTextAnswer(null);
              }}
            >
              Clear
            </button>
          </div>
          {freeTextAnswer && (
            <div className="mt-sm">
              <h3>Answer</h3>
              <p className="card-lead">{freeTextAnswer}</p>
              <p className="disclaimer">
                Answers are based on general Hemophilia education material and cannot replace personalised advice from
                your hematologist or treatment centre.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

