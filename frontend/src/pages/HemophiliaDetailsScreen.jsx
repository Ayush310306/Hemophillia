import React, { useState, useEffect } from "react";
import api from "../apiClient";
import { useNavigate } from "react-router-dom";

const HemophiliaDetailsScreen = () => {
  const [form, setForm] = useState({
    type: "",
    severity: "",
    ageAtDiagnosis: "",
    familyHistory: "",
    geneticTestingDone: "",
    currentFactorTherapy: "",
    otherMedications: "",
    jointsAffected: [],
    targetJoint: "",
    bleedFrequency: "",
    lastBleedDate: "",
    underPhysiotherapy: "",
    mobilityLimitation: "",
    assistiveDevices: "",
  });
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const toggleJoint = (joint) => {
    setForm((prev) => {
      const exists = prev.jointsAffected.includes(joint);
      return {
        ...prev,
        jointsAffected: exists
          ? prev.jointsAffected.filter((j) => j !== joint)
          : [...prev.jointsAffected, joint],
      };
    });
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    // basic required validation for dropdowns
    if (!form.type || !form.severity || !form.bleedFrequency || form.underPhysiotherapy === "") {
      setError("Please fill in all required clinical fields before continuing.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const payload = {
        ...form,
        ageAtDiagnosis: form.ageAtDiagnosis
          ? Number(form.ageAtDiagnosis)
          : undefined,
        lastBleedDate: form.lastBleedDate || undefined,
        underPhysiotherapy:
          form.underPhysiotherapy === ""
            ? undefined
            : form.underPhysiotherapy === "Yes",
      };
      await api.post("/hemophilia-details", payload);
      const res = await api.get("/hemophilia-details/summary");
      setSummary(res.data.summary);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to save details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      {!summary ? (
        <>
          <div className="card-header">
            <h2 className="card-title">Hemophilia Details</h2>
            <p className="card-subtitle">
              Please fill in your clinical details to help tailor recommendations.
            </p>
          </div>
          <h3 style={{ fontSize: "1rem", marginTop: 0 }}>Clinical Classification</h3>
          <div className="form-row">
            <div className="form-field">
              <label>Type of Hemophilia</label>
              <select
                value={form.type}
                onChange={(e) => updateField("type", e.target.value)}
                required
              >
                <option value="">Select type</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="None">None</option>
              </select>
            </div>
            <div className="form-field">
              <label>Severity</label>
              <select
                value={form.severity}
                onChange={(e) => updateField("severity", e.target.value)}
                required
              >
                <option value="">Select severity</option>
                <option value="Mild">Mild</option>
                <option value="Moderate">Moderate</option>
                <option value="Severe">Severe</option>
                <option value="None">None</option>
              </select>
            </div>
            <div className="form-field">
              <label>Age at Diagnosis (years)</label>
              <input
                type="number"
                value={form.ageAtDiagnosis}
                onChange={(e) => updateField("ageAtDiagnosis", e.target.value)}
              />
            </div>
          </div>

          <h3 style={{ fontSize: "1rem" }}>Treatment Profile</h3>
          <div className="form-row">
            <div className="form-field">
              <label>Current Factor Therapy</label>
              <input
                value={form.currentFactorTherapy}
                onChange={(e) =>
                  updateField("currentFactorTherapy", e.target.value)
                }
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label>Other Medications</label>
              <input
                value={form.otherMedications}
                onChange={(e) => updateField("otherMedications", e.target.value)}
              />
            </div>
          </div>

          <h3 style={{ fontSize: "1rem" }}>Bleeding Pattern</h3>
          <div className="form-row">
            <div className="form-field">
              <label>Joints Affected</label>
              <div className="chip-group">
                {["Knee", "Ankle", "Elbow", "Shoulder", "Hip", "Wrist"].map(
                  (joint) => (
                    <button
                      key={joint}
                      type="button"
                      className={`chip ${
                        form.jointsAffected.includes(joint) ? "selected" : ""
                      }`}
                      onClick={() => toggleJoint(joint)}
                    >
                      {joint}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label>Target Joint</label>
              <input
                value={form.targetJoint}
                onChange={(e) => updateField("targetJoint", e.target.value)}
              />
            </div>
            <div className="form-field">
              <label>Frequency of Bleeds</label>
              <select
                value={form.bleedFrequency}
                onChange={(e) => updateField("bleedFrequency", e.target.value)}
                required
              >
                <option value="">Select frequency</option>
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Rare">Rare</option>
                <option value="None">None</option>
              </select>
            </div>
            <div className="form-field">
              <label>Last Bleeding Episode (date)</label>
              <input
                type="date"
                value={form.lastBleedDate}
                onChange={(e) => updateField("lastBleedDate", e.target.value)}
              />
            </div>
          </div>

          <h3 style={{ fontSize: "1rem" }}>Physiotherapy & Mobility</h3>
          <div className="form-row">
            <div className="form-field">
              <label>Under Physiotherapy?</label>
              <select
                value={form.underPhysiotherapy}
                onChange={(e) =>
                  updateField("underPhysiotherapy", e.target.value)
                }
                required
              >
                <option value="">Select option</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <div className="form-field">
              <label>Mobility Limitation</label>
              <select
                value={form.mobilityLimitation}
                onChange={(e) =>
                  updateField("mobilityLimitation", e.target.value)
                }
              >
                <option value="">None</option>
                <option value="Mild">Mild</option>
                <option value="Moderate">Moderate</option>
                <option value="Severe">Severe</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label>Assistive Devices (if any)</label>
              <input
                value={form.assistiveDevices}
                onChange={(e) =>
                  updateField("assistiveDevices", e.target.value)
                }
              />
            </div>
          </div>

          {error && (
            <div style={{ color: "red", fontSize: "0.85rem", marginTop: "0.5rem" }}>
              {error}
            </div>
          )}

          <div className="btn-row">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/awareness")}
            >
              Return to Home
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save & Generate Recommendation"}
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="card-header">
            <h2 className="card-title">Your Hemophilia Summary</h2>
            <p className="card-subtitle">
              Please review your clinical details and explore the available
              resources.
            </p>
          </div>
          <div style={{ fontSize: "0.95rem", marginBottom: "1rem" }}>
            <p>
              <strong>Type:</strong> {summary.type}
            </p>
            <p>
              <strong>Severity:</strong> {summary.severity}
            </p>
            <p>
              <strong>Age at diagnosis:</strong>{" "}
              {summary.ageAtDiagnosis ?? "Not specified"}
            </p>
            <p>
              <strong>Current factor therapy:</strong>{" "}
              {summary.currentFactorTherapy || "-"}
            </p>
            <p>
              <strong>Joints affected:</strong>{" "}
              {summary.jointsAffected?.length
                ? summary.jointsAffected.join(", ")
                : "-"}
            </p>
            <p>
              <strong>Target joint:</strong> {summary.targetJoint || "-"}
            </p>
            <p>
              <strong>Bleed frequency:</strong> {summary.bleedFrequency || "-"}
            </p>
            <p>
              <strong>Under physiotherapy:</strong>{" "}
              {summary.underPhysiotherapy ? "Yes" : "No / Not specified"}
            </p>
            <p>
              <strong>Mobility limitation:</strong>{" "}
              {summary.mobilityLimitation || "-"}
            </p>
          </div>
          <h3 style={{ fontSize: "1rem" }}>Helpful Resources</h3>
          <ul>
            {summary.resources?.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/awareness")}
            >
              Return to Home
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate("/care-guidance")}
            >
              Exercise with us
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default HemophiliaDetailsScreen;

