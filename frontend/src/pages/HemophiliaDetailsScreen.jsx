import React, { useState } from "react";
import api from "../apiClient";
import { useNavigate } from "react-router-dom";

const HemophiliaDetailsScreen = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    type: "",
    severity: "",
    ageAtDiagnosis: "",
    currentFactorTherapy: "",
    otherMedications: "",
    jointsAffected: [],
    bleedFrequency: "",
    lastBleedDate: "",
    underPhysiotherapy: "",
    mobilityLimitation: "",
    assistiveDevices: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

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

  const handleSubmit = async () => {
    if (!form.type || !form.severity || !form.bleedFrequency || form.underPhysiotherapy === "") {
      setError("Please complete required fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await api.post("/hemophilia-details", form);
      navigate("/care-guidance");
    } catch {
      setError("Failed to save details.");
    } finally {
      setLoading(false);
    }
  };

  const sectionDone = {
    classification: form.type && form.severity,
    treatment: form.currentFactorTherapy,
    bleeding: form.bleedFrequency,
    physio: form.underPhysiotherapy !== "",
  };

  return (
    <div className="page">
      <div className="glass-container">

        <h1 className="main-title">Hemophilia Clinical Details</h1>

        {/* Clinical Classification */}
        <div className={`section ${sectionDone.classification ? "done" : ""}`}>
          <h2>Clinical Classification</h2>

          <label>Type of Hemophilia</label>
          <select value={form.type} onChange={(e) => updateField("type", e.target.value)}>
            <option value="">Select</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
          </select>

          <label>Severity</label>
          <select value={form.severity} onChange={(e) => updateField("severity", e.target.value)}>
            <option value="">Select</option>
            <option value="Mild">Mild</option>
            <option value="Moderate">Moderate</option>
            <option value="Severe">Severe</option>
          </select>

          <label>Age at Diagnosis</label>
          <input
            type="number"
            value={form.ageAtDiagnosis}
            onChange={(e) => updateField("ageAtDiagnosis", e.target.value)}
          />
        </div>

        {/* Treatment */}
        <div className={`section ${sectionDone.treatment ? "done" : ""}`}>
          <h2>Treatment Profile</h2>

          <label>Current Factor Therapy</label>
          <input
            value={form.currentFactorTherapy}
            onChange={(e) => updateField("currentFactorTherapy", e.target.value)}
          />

          <label>Other Medications</label>
          <input
            value={form.otherMedications}
            onChange={(e) => updateField("otherMedications", e.target.value)}
          />
        </div>

        {/* Bleeding */}
        <div className={`section ${sectionDone.bleeding ? "done" : ""}`}>
          <h2>Bleeding Pattern</h2>

          <div className="chips">
            {["Knee", "Ankle", "Elbow", "Shoulder", "Hip", "Wrist"].map((joint) => (
              <button
                key={joint}
                type="button"
                className={`chip ${form.jointsAffected.includes(joint) ? "active" : ""}`}
                onClick={() => toggleJoint(joint)}
              >
                {joint}
              </button>
            ))}
          </div>

          <label>Bleed Frequency</label>
          <select value={form.bleedFrequency} onChange={(e) => updateField("bleedFrequency", e.target.value)}>
            <option value="">Select</option>
            <option value="Monthly">Monthly</option>
            <option value="Quarterly">Quarterly</option>
            <option value="Rare">Rare</option>
          </select>

          <label>Last Bleed Date</label>
          <input
            type="date"
            value={form.lastBleedDate}
            onChange={(e) => updateField("lastBleedDate", e.target.value)}
          />
        </div>

        {/* Physio */}
        <div className={`section ${sectionDone.physio ? "done" : ""}`}>
          <h2>Physiotherapy & Mobility</h2>

          <label>Under Physiotherapy?</label>
          <select
            value={
              form.underPhysiotherapy === ""
                ? ""
                : form.underPhysiotherapy
                  ? "Yes"
                  : "No"
            }
            onChange={(e) =>
              updateField(
                "underPhysiotherapy",
                e.target.value === "Yes"
              )
            }
          >
            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          <label>Mobility Limitation</label>
          <select value={form.mobilityLimitation} onChange={(e) => updateField("mobilityLimitation", e.target.value)}>
            <option value="">None</option>
            <option value="Mild">Mild</option>
            <option value="Moderate">Moderate</option>
            <option value="Severe">Severe</option>
          </select>

          <label>Assistive Devices</label>
          <input
            value={form.assistiveDevices}
            onChange={(e) => updateField("assistiveDevices", e.target.value)}
          />
        </div>

        {error && <div className="error">{error}</div>}

        <div className="btn-row">
          <button className="secondary" onClick={() => navigate("/awareness")}>
            Back
          </button>
          <button className="primary" onClick={handleSubmit} disabled={loading}>
            {loading ? "Saving..." : "Save & Continue"}
          </button>
        </div>

      </div>


<style>{`

/* ===== FULL PAGE BACKGROUND ===== */
.page {
  min-height: 100vh;
  width: 100%;
  padding: 80px 20px;
  background-image: url("/images/login-bg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* ===== MAIN GLASS CONTAINER ===== */
.glass-container {
  width: 1500px;
  max-width: 95%;
  padding: 60px;
  border-radius: 32px;
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border: 1px solid rgba(255,255,255,0.3);
  box-shadow: 0 50px 120px rgba(0,0,0,0.3);
  animation: fadeUp 0.5s ease;
}

/* ===== TITLE ===== */
.main-title {
  font-size: 33px;
  font-weight: 600;
  margin-bottom: 40px;
  color: black;
  text-align: center;
}

/* ===== SECTION ===== */
.section {
  margin-bottom: 35px;
  padding: 30px;
  border-radius: 22px;
  background: rgba(255,255,255,0.1);
  transition: 0.3s ease;
}

.section.done {
  border: 1px solid #4a7dfc;
  background: rgba(74,125,252,0.15);
  box-shadow: 0 15px 40px rgba(74,125,252,0.3);
}

.section h2 {
  font-size: 21px;
  margin-bottom: 20px;
  color: black;
}

/* ===== LABEL ===== */
label {
  display: block;
  font-size: 18px;
  margin-bottom: 6px;
  margin-top: 14px;
  color: black;
}

/* ===== INPUTS ===== */
input,
select {
  width: 100%;
  padding: 14px 20px;
  border-radius: 40px;
  border: 1px solid rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.2);
  color: black;
  font-size: 19px;
  transition: 0.3s ease;
}

input::placeholder {
  color: black;
}

input:hover,
select:hover {
  background: rgba(255,255,255,0.25);
}

input:focus,
select:focus {
  outline: none;
  border-color: #4a7dfc;
  background: rgba(255,255,255,0.3);
  box-shadow: 0 0 0 4px rgba(74,125,252,0.25);
}

/* ===== CHIPS ===== */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 10px;
}

.chip {
  padding: 8px 16px;
  border-radius: 30px;
  border: 1px solid rgba(255,255,255,0.4);
  background: rgba(255,255,255,0.2);
  color: black;
  font-size: 18px;
  cursor: pointer;
  transition: 0.3s ease;
}

.chip:hover {
  background: rgba(255,255,255,0.3);
}

.chip.active {
  background: linear-gradient(90deg,#4a7dfc,#5f8dff);
  border: none;
  box-shadow: 0 8px 25px rgba(74,125,252,0.5);
}

/* ===== BUTTON ROW ===== */
.btn-row {
  margin-top: 40px;
  display: flex;
  justify-content: space-between;
}

/* Secondary */
.secondary {
  padding: 12px 26px;
  border-radius: 40px;
  background: rgba(255,255,255,0.2);
  border: 1px solid rgba(255,255,255,0.4);
  color: black;
  height: 50px;
  font-size: 18px;
  width: 120px;
  cursor: pointer;
  transition: 0.3s ease;
}
  /* ===== CUSTOM SELECT ===== */





.secondary:hover {
  background: rgba(255,255,255,0.3);
}

/* Primary */
.primary {
  padding: 12px 32px;
  border-radius: 40px;
  border: none;
  background: linear-gradient(90deg,#4a7dfc,#5f8dff);
  color: white;
  font-weight: 500;
  height: 50px;
  font-size: 18px;
  width: 250px;
  cursor: pointer;
  transition: 0.3s ease;
  box-shadow: 0 15px 35px rgba(74,125,252,0.4);
}

.primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 45px rgba(74,125,252,0.6);
}

/* ERROR */
.error {
  color: #ff6b6b;
  margin-top: 15px;
  font-size: 18px;
}

/* Animation */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* MOBILE */
/* ================= MOBILE ================= */

@media (max-width:768px){

.page{
padding:40px 15px;
align-items:flex-start;
}

.glass-container{
padding:28px 18px;
border-radius:20px;
}

/* TITLE */

.main-title{
font-size:24px;
margin-bottom:25px;
}

/* SECTION */

.section{
padding:18px;
margin-bottom:20px;
}

.section h2{
font-size:17px;
}

/* LABEL */

label{
font-size:14px;
margin-top:10px;
}

/* INPUTS */

input,
select{
padding:10px 14px;
font-size:14px;
border-radius:20px;
}

/* CHIPS */

.chip{
font-size:13px;
padding:6px 12px;
}

/* BUTTONS */

.btn-row{
flex-direction:column;
gap:10px;
margin-top:25px;
}

.primary,
.secondary{
width:100%;
height:42px;
font-size:14px;
}

/* ERROR */

.error{
font-size:14px;
}

}
`}</style>
    </div>
  );
};

export default HemophiliaDetailsScreen;