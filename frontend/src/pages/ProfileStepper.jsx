import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apiClient";

const steps = [
  "Patient Identification",
  "Contact Information",
  "Emergency Contact",
  "Socio-Demographic",
  "Care Center Linkage",
  "Review & Submit",
];

// ✅ DROPDOWNS
const genderOptions = ["Male", "Female", "Other"];
const bloodGroupOptions = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const stateOptions = ["Maharashtra", "Gujarat", "Delhi", "Karnataka"];
const relationshipOptions = ["Father", "Mother", "Brother", "Sister", "Spouse"];
const maritalOptions = ["Single", "Married"];
const educationOptions = ["Primary", "Secondary", "Graduate", "Postgraduate"];
const insuranceOptions = ["Yes", "No"];

const emptyProfile = {
  fullName: "",
  gender: "",
  dob: "",
  age: "",
  bloodGroup: "",
  mobile: "",
  alternateContact: "",
  address: "",
  city: "",
  state: "",
  pinCode: "",
  emergencyName: "",
  emergencyRelationship: "",
  emergencyPhone: "",
  maritalStatus: "",
  educationLevel: "",
  occupation: "",
  annualIncome: "",
  insuranceStatus: "",
  insuranceProvider: "",
  htcName: "",
  hematologistName: "",
  hospitalName: "",
  existingPatientNumber: "",
};

const ProfileStepper = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [profile, setProfile] = useState(emptyProfile);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get("/profile/patient-profile");
        const existing = res.data || {};
        setProfile((prev) => ({
          ...prev,
          ...existing,
          dob: existing.dob ? existing.dob.substring(0, 10) : "",
        }));
      } catch {}
      setLoading(false);
    };
    setLoading(true);
    loadProfile();
  }, []);

  // ✅ UPDATE FIELD
  const updateField = (field, value) => {

    if (["mobile", "alternateContact", "emergencyPhone"].includes(field)) {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
    }

    if (field === "dob") {
      const birthDate = new Date(value);
      const today = new Date();

      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();

      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      setProfile((prev) => ({
        ...prev,
        dob: value,
        age: age >= 0 ? age : "",
      }));
      return;
    }

    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  // ✅ PIN AUTO
const fetchLocationFromPin = async (pin) => {
  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
    const data = await res.json();

    if (
      data &&
      data[0] &&
      data[0].Status === "Success" &&
      data[0].PostOffice &&
      data[0].PostOffice.length > 0
    ) {
      const postOffice = data[0].PostOffice[0];

      setProfile((prev) => ({
        ...prev,
        city: postOffice.District || "",
        state: postOffice.State || "",
      }));

      setError("");
    } else {
      setError("Invalid PIN Code");
    }
  } catch (err) {
    console.log(err);
    setError("PIN service error");
  }
};

  // ✅ VALIDATION
  const handleNext = () => {

  // Step 0
  if (activeStep === 0) {
    if (!profile.fullName || !profile.gender || !profile.dob || !profile.bloodGroup) {
      setError("Fill all required fields");
      return;
    }
  }

  // Step 1
  if (activeStep === 1) {

    if (!profile.mobile || !/^\d{10}$/.test(profile.mobile)) {
      setError("Enter valid 10 digit mobile number");
      return;
    }

    if (!profile.pinCode || !/^\d{6}$/.test(profile.pinCode)) {
      setError("Enter valid 6 digit PIN code");
      return;
    }

    if (!profile.state || !profile.city) {
      setError("City and State required");
      return;
    }
  }

  // Step 2
  if (activeStep === 2) {
    if (!profile.emergencyName || !profile.emergencyRelationship || !/^\d{10}$/.test(profile.emergencyPhone)) {
      setError("Enter valid emergency contact");
      return;
    }
  }

  setError("");
  setActiveStep((s) => s + 1);
};

  const handleBack = () => {
    setActiveStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    setSaving(true);
    setError("");
    try {
      await api.post("/profile/patient-profile", profile);
      navigate("/awareness");
    } catch {
      setError("Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const renderField = (label, field, type = "text") => (
    <div className="form-field">
      <label>{label}</label>
      <input
        type={type}
        value={profile[field]}
        onChange={(e) => updateField(field, e.target.value)}
      />
    </div>
  );

  const renderSelect = (label, field, options) => (
    <div className="form-field">
      <label>{label}</label>
      <select
        value={profile[field]}
        onChange={(e) => updateField(field, e.target.value)}
      >
        <option value="">Select {label}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <>
            {renderField("Full Name", "fullName")}
            {renderSelect("Gender", "gender", genderOptions)}
            {renderField("Date of Birth", "dob", "date")}
            {renderField("Age", "age")}
            {renderSelect("Blood Group", "bloodGroup", bloodGroupOptions)}
          </>
        );

      case 1:
        return (
          <>
            {renderField("Mobile Number", "mobile")}
            {renderField("Alternate Contact", "alternateContact")}
            {renderSelect("State", "state", stateOptions)}
            {renderField("City", "city")}

            <div className="form-field">
              <label>PIN Code</label>
              <input
                value={profile.pinCode}
                onChange={(e) => {
                  const val = e.target.value;

                  if (!/^\d*$/.test(val)) return;
                  if (val.length > 6) return;

                  updateField("pinCode", val);

                  if (val.length === 6) {
                    fetchLocationFromPin(val);
                  }
                }}
              />
            </div>
          </>
        );

      case 2:
        return (
          <>
            {renderField("Emergency Name", "emergencyName")}
            {renderSelect("Relationship", "emergencyRelationship", relationshipOptions)}
            {renderField("Emergency Phone", "emergencyPhone")}
          </>
        );

      case 3:
        return (
          <>
            {renderSelect("Marital Status", "maritalStatus", maritalOptions)}
            {renderSelect("Education Level", "educationLevel", educationOptions)}
            {renderField("Occupation", "occupation")}
            {renderField("Annual Income", "annualIncome")}
            {renderSelect("Insurance Status", "insuranceStatus", insuranceOptions)}
            {renderField("Insurance Provider", "insuranceProvider")}
          </>
        );

      case 4:
        return (
          <>
            {renderField("HTC Name", "htcName")}
            {renderField("Hematologist Name", "hematologistName")}
            {renderField("Hospital Name", "hospitalName")}
            {renderField("Patient Registration Number", "existingPatientNumber")}
          </>
        );

      case 5:
        return (
    <div className="review-container">

      <div className="review-section">
        <h3>Patient Identification</h3>
        <div className="review-grid">
          <div>
            <strong>Patient ID:</strong> {profile.patientId}
          </div>
          <div><span>Full Name</span><strong>{profile.fullName || "-"}</strong></div>
          <div><span>Gender</span><strong>{profile.gender || "-"}</strong></div>
          <div><span>Date of Birth</span><strong>{profile.dob || "-"}</strong></div>
          <div><span>Blood Group</span><strong>{profile.bloodGroup || "-"}</strong></div>
        </div>
      </div>

      <div className="review-section">
        <h3>Contact Information</h3>
        <div className="review-grid">
          <div><span>Mobile</span><strong>{profile.mobile || "-"}</strong></div>
          <div><span>Alternate Contact</span><strong>{profile.alternateContact || "-"}</strong></div>
          <div><span>State</span><strong>{profile.state || "-"}</strong></div>
          <div><span>City</span><strong>{profile.city || "-"}</strong></div>
          <div><span>PIN Code</span><strong>{profile.pinCode || "-"}</strong></div>
        </div>
      </div>

      <div className="review-section">
        <h3>Emergency Contact</h3>
        <div className="review-grid">
          <div><span>Name</span><strong>{profile.emergencyName || "-"}</strong></div>
          <div><span>Relationship</span><strong>{profile.emergencyRelationship || "-"}</strong></div>
          <div><span>Phone</span><strong>{profile.emergencyPhone || "-"}</strong></div>
        </div>
      </div>

      <div className="review-section">
        <h3>Socio-Demographic</h3>
        <div className="review-grid">
          <div><span>Marital Status</span><strong>{profile.maritalStatus || "-"}</strong></div>
          <div><span>Education</span><strong>{profile.educationLevel || "-"}</strong></div>
          <div><span>Occupation</span><strong>{profile.occupation || "-"}</strong></div>
          <div><span>Income</span><strong>{profile.annualIncome || "-"}</strong></div>
          <div><span>Insurance</span><strong>{profile.insuranceStatus || "-"}</strong></div>
        </div>
      </div>

    </div>
  );

      default:
        return null;
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="page">
      <div className="glass-card">

        <h2 className="title">Patient Registration</h2>

        <div className="form-area">
          {renderStepContent()}
        </div>

        {error && <div className="error">{error}</div>}

        <div className="btn-row">
          <button className="secondary" onClick={handleBack} disabled={activeStep === 0}>Back</button>

          {activeStep < steps.length - 1 ? (
            <button className="primary" onClick={handleNext}>Next</button>
          ) : (
            <button className="primary" onClick={handleSubmit} disabled={saving}>
              {saving ? "Submitting..." : "Submit"}
            </button>
          )}
        </div>

      </div>
    <style>{`
          body {
            margin: 0;
            padding: 0;
          }

        /* ===== FULL PAGE BACKGROUND ===== */
        .page {
          min-height: 100vh;
          width: 100%;
          padding :0;
          margin: 0;
          background-image: url("/images/medical-bg.png");
          background-size: cover;
          background-image: url("/images/medical-bg.png");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 60px 20px;
          position: relative;
        }

        /* Soft dark overlay for depth */
        .page::before {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(20,40,80,0.25);
          backdrop-filter: blur(2px);
        }

        /* ===== GLASS CARD ===== */
        .glass-card {
          position: relative;
          z-index: 2;
          width: 850px;
          max-width: 95%;
          padding: 60px;
          border-radius: 32px;

          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);

          border: 1px solid rgba(255, 255, 255, 0.3);

          box-shadow:
            0 30px 80px rgba(0,0,0,0.25),
            inset 0 1px 0 rgba(255,255,255,0.4);

          transition: 0.4s ease;
        }

        /* Light reflection effect */
        .glass-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          height: 50%;
          width: 100%;
          background: linear-gradient(
            to bottom,
            rgba(255,255,255,0.35),
            rgba(255,255,255,0.05)
          );
          border-radius: 32px 32px 0 0;
          pointer-events: none;
        }

        /* ===== TITLE ===== */
        .title {
          font-size: 30px;
          font-weight: 700;
          color: black;
          margin-bottom: 8px;
        }

        .subtitle {
          color: black;
          margin-bottom: 35px;
          font-size: 16px;
        }

        /* ===== STEPPER ===== */
        .stepper {
          display: flex;
          gap: 10px;
          margin-bottom: 35px;
          flex-wrap: wrap;
        }

        .step {
          padding: 8px 16px;
          border-radius: 20px;
          background: rgba(255,255,255,0.2);
          color: black;
          font-size: 16px;
          transition: 0.3s;
        }

        .step.active {
          background: white;
          color: #1f2d4a;
          font-weight: 600;
        }

        /* ===== FORM FIELDS ===== */
        .form-field {
          display: flex;
          flex-direction: column;
          margin-bottom: 18px;
        }

        .form-field label {
          font-size: 18px;
          margin-bottom: 6px;
          color: black;
        }

        .form-field input,
        .form-field select {
        margin-top: 10px;
          padding: 14px 18px;
          border-radius: 40px;
          border: 1px solid rgba(255,255,255,0.4);
          background: rgba(255,255,255,0.25);
          color: black;
          font-size: 16px;
          transition: 0.3s;
        }

        .form-field input::placeholder {
          color: black;
          font-size: 16px;
        }

        .form-field input:focus,
        .form-field select:focus {
          outline: none;
          background: rgba(255,255,255,0.35);
          border-color: white;
          box-shadow: 0 0 0 4px rgba(255,255,255,0.25);
        }

        /* ===== BUTTONS ===== */
        .btn-row {
          margin-top: 35px;
          display: flex;
          justify-content: space-between;
        }

        .btn-row button {
          padding: 12px 28px;
          border-radius: 40px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s ease;
        }

        .primary {
        height: 50px;
        width: 150px;
        font-size: 16px;
          background: white;
          color: #1f2d4a;
        }

        .primary:hover {
          background: #1f2d4a;
          color : white;
          transform: translateY(-2px);
        }

        .secondary {
        height: 50px;
        width: 150px;
        font-size: 16px;
          background: rgba(255,255,255,0.3);
          color: black;
        }

        .secondary:hover {
          background: rgba(255,255,255,0.5);
        }

        /* ===== ERROR ===== */
        .error {
          color: red;
          margin-top: 10px;
        }
          .review-container {
            display: flex;
            flex-direction: column;
            gap: 30px;
          }

          .review-section {
            background: rgba(255,255,255,0.25);
            backdrop-filter: blur(10px);
            padding: 25px;
            border-radius: 20px;
            border: 1px solid rgba(255,255,255,0.3);
          }

          .review-section h3 {
            margin-bottom: 20px;
            color: black;
            font-size: 20px;
          }

          .review-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px 30px;
          }

          .review-grid div {
            display: flex;
            flex-direction: column;
          }

          .review-grid span {
            font-size: 20px;
            color: black;
          }

          .review-grid strong {
            font-size: 17px;
            color: black;
          }

          

          /* Mobile */
          @media (max-width: 600px) {
            .review-grid {
              grid-template-columns: 1fr;
            }
          }

        /* ===== MOBILE ===== */
        /* ================= MOBILE ================= */

      @media (max-width:600px){

      .page{
      padding:40px 15px;
      align-items:flex-start;
      }

      /* CARD */

      .glass-card{
      padding:24px 18px;
      border-radius:20px;
      }

      /* TITLE */

      .title{
      font-size:22px;
      }

      .subtitle{
      font-size:14px;
      margin-bottom:20px;
      }

      /* STEPPER */

      .stepper{
      gap:6px;
      margin-bottom:22px;
      }

      .step{
      font-size:12px;
      padding:6px 12px;
      }

      /* FORM */

      .form-field label{
      font-size:14px;
      }

      .form-field input,
      .form-field select{
      padding:10px 14px;
      font-size:14px;
      border-radius:18px;
      }

      /* REVIEW SECTION */

      .review-section{
      padding:16px;
      border-radius:14px;
      }

      .review-section h3{
      font-size:16px;
      margin-bottom:12px;
      }

      .review-grid{
      grid-template-columns:1fr;
      gap:10px;
      }

      .review-grid span{
      font-size:13px;
      }

      .review-grid strong{
      font-size:14px;
      }

      /* BUTTONS */

      .btn-row{
      flex-direction:column;
      gap:10px;
      margin-top:25px;
      }

      .btn{
      width:100%;
      height:42px;
      font-size:14px;
      }

}        `}</style>

    </div>
  );
};



export default ProfileStepper;