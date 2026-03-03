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

const emptyProfile = {
  fullName: "",
  gender: "",
  dob: "",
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
      } catch {
        // ignore if not found
      } finally {
        setLoading(false);
      }
    };
    setLoading(true);
    loadProfile();
  }, []);

  const updateField = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const isValidIndianMobile = (value) => /^\d{10}$/.test(value || "");
  const isValidPin = (value) => /^\d{6}$/.test(value || "");

  const validateStep = (stepIdx) => {
    // Defaults per your earlier spec:
    // Required:
    // - Patient identification: fullName, gender, dob, bloodGroup
    // - Contact: mobile(10 digits), state, city, pinCode(6 digits)
    // - Emergency: name, relationship, phone(10 digits)
    // Optional: alternateContact, socio-demographic optional, care center optional

    if (stepIdx === 0) {
      if (!profile.fullName?.trim()) return { ok: false, msg: "Full Name is required." };
      if (!profile.gender) return { ok: false, msg: "Gender is required." };
      if (!profile.dob) return { ok: false, msg: "Date of Birth is required." };
      if (!profile.bloodGroup) return { ok: false, msg: "Blood Group is required." };
      return { ok: true, msg: "" };
    }

    if (stepIdx === 1) {
      if (!isValidIndianMobile(profile.mobile))
        return { ok: false, msg: "Mobile Number must be exactly 10 digits." };
      if (!profile.state) return { ok: false, msg: "State is required." };
      if (!profile.city?.trim()) return { ok: false, msg: "City is required." };
      if (!isValidPin(profile.pinCode))
        return { ok: false, msg: "PIN Code must be exactly 6 digits." };
      if (profile.alternateContact && !isValidIndianMobile(profile.alternateContact))
        return { ok: false, msg: "Alternate Contact must be exactly 10 digits (if provided)." };
      return { ok: true, msg: "" };
    }

    if (stepIdx === 2) {
      if (!profile.emergencyName?.trim())
        return { ok: false, msg: "Emergency Contact Name is required." };
      if (!profile.emergencyRelationship?.trim())
        return { ok: false, msg: "Relationship is required." };
      if (!isValidIndianMobile(profile.emergencyPhone))
        return { ok: false, msg: "Emergency Contact Number must be exactly 10 digits." };
      return { ok: true, msg: "" };
    }

    // Socio-demographic and care center linkage are optional by default
    return { ok: true, msg: "" };
  };

  const canProceed = validateStep(activeStep).ok;

  const handleNext = () => {
    const { ok, msg } = validateStep(activeStep);
    if (!ok) {
      setError(msg);
      return;
    }
    setError("");
    if (activeStep < steps.length - 1) {
      setActiveStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep((s) => s - 1);
    }
  };

  const handleSubmit = async () => {
    setSaving(true);
    setError("");
    try {
      // Validate required steps again before final submit
      for (const stepIdx of [0, 1, 2]) {
        const { ok, msg } = validateStep(stepIdx);
        if (!ok) {
          setActiveStep(stepIdx);
          setError(msg);
          setSaving(false);
          return;
        }
      }
      await api.post("/profile/patient-profile", profile);
      navigate("/awareness");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to save profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <>
            <div className="form-row">
              <div className="form-field">
                <label>Full Name</label>
                <input
                  value={profile.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Gender</label>
                <select
                  value={profile.gender}
                  onChange={(e) => updateField("gender", e.target.value)}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-field">
                <label>Date of Birth</label>
                <input
                  type="date"
                  value={profile.dob}
                  onChange={(e) => updateField("dob", e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label>Blood Group</label>
                <select
                  value={profile.bloodGroup}
                  onChange={(e) => updateField("bloodGroup", e.target.value)}
                  required
                >
                  <option value="">Select blood group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
            </div>
          </>
        );
      case 1:
        return (
          <>
            <div className="form-row">
              <div className="form-field">
                <label>Mobile Number (10-digit)</label>
                <input
                  value={profile.mobile}
                  onChange={(e) => {
                    const numeric = e.target.value.replace(/\D/g, "");
                    updateField("mobile", numeric.slice(0, 10));
                  }}
                  required
                />
              </div>
              <div className="form-field">
                <label>Alternate Contact</label>
                <input
                  value={profile.alternateContact}
                  onChange={(e) => {
                    const numeric = e.target.value.replace(/\D/g, "");
                    updateField("alternateContact", numeric.slice(0, 10));
                  }}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>State</label>
                <select
                  value={profile.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  required
                >
                  <option value="">Select state</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-field">
                <label>City</label>
                <input
                  value={profile.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label>PIN Code</label>
                <input
                  value={profile.pinCode}
                  onChange={(e) => {
                    const numeric = e.target.value.replace(/\D/g, "");
                    updateField("pinCode", numeric.slice(0, 6));
                  }}
                  required
                />
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <>
            <div className="form-row">
              <div className="form-field">
                <label>Emergency Contact Name</label>
                <input
                  value={profile.emergencyName}
                  onChange={(e) => updateField("emergencyName", e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Relationship</label>
                <input
                  value={profile.emergencyRelationship}
                  onChange={(e) =>
                    updateField("emergencyRelationship", e.target.value)
                  }
                  required
                />
              </div>
              <div className="form-field">
                <label>Emergency Contact Number</label>
                <input
                  value={profile.emergencyPhone}
                  onChange={(e) => {
                    const numeric = e.target.value.replace(/\D/g, "");
                    updateField("emergencyPhone", numeric.slice(0, 10));
                  }}
                  required
                />
              </div>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <div className="form-row">
              <div className="form-field">
                <label>Marital Status</label>
                <select
                  value={profile.maritalStatus}
                  onChange={(e) => updateField("maritalStatus", e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="Married">Married</option>
                  <option value="Unmarried">Unmarried</option>
                  <option value="Other">Other</option>
                  <option value="PreferNotToSay">Prefer not to say</option>
                </select>
              </div>
              <div className="form-field">
                <label>Education Level</label>
                <input
                  value={profile.educationLevel}
                  onChange={(e) => updateField("educationLevel", e.target.value)}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Occupation</label>
                <input
                  value={profile.occupation}
                  onChange={(e) => updateField("occupation", e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Annual Household Income (optional)</label>
                <input
                  value={profile.annualIncome}
                  onChange={(e) => updateField("annualIncome", e.target.value)}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Insurance Status</label>
                <input
                  value={profile.insuranceStatus}
                  onChange={(e) => updateField("insuranceStatus", e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Insurance Provider</label>
                <input
                  value={profile.insuranceProvider}
                  onChange={(e) => updateField("insuranceProvider", e.target.value)}
                />
              </div>
            </div>
          </>
        );
      case 4:
        return (
          <>
            <div className="form-row">
              <div className="form-field">
                <label>Registered Hemophilia Treatment Centre (HTC)</label>
                <input
                  value={profile.htcName}
                  onChange={(e) => updateField("htcName", e.target.value)}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Treating Hematologist Name</label>
                <input
                  value={profile.hematologistName}
                  onChange={(e) => updateField("hematologistName", e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Hospital / Clinic Name</label>
                <input
                  value={profile.hospitalName}
                  onChange={(e) => updateField("hospitalName", e.target.value)}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Existing Patient Registration Number</label>
                <input
                  value={profile.existingPatientNumber}
                  onChange={(e) =>
                    updateField("existingPatientNumber", e.target.value)
                  }
                />
              </div>
            </div>
          </>
        );
      case 5:
        return (
          <div>
            <p style={{ fontSize: "0.95rem", marginBottom: "0.75rem" }}>
              Please review your details before submitting.
            </p>
            <div style={{ fontSize: "0.9rem", display: "grid", gap: "0.4rem" }}>
              {Object.entries(profile).map(([key, value]) => (
                <div key={key}>
                  <strong>{key}:</strong> {value || "-"}
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="card">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Patient Registration</h2>
        <p className="card-subtitle">
          Step {activeStep + 1} of {steps.length}: {steps[activeStep]}
        </p>
      </div>
      <div className="stepper">
        {steps.map((label, index) => (
          <div
            key={label}
            className={`step ${index === activeStep ? "active" : ""}`}
          >
            {index + 1}. {label}
          </div>
        ))}
      </div>
      {renderStepContent()}
      {error && (
        <div style={{ color: "red", fontSize: "0.85rem", marginTop: "0.5rem" }}>
          {error}
        </div>
      )}
      <div className="btn-row">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleBack}
          disabled={activeStep === 0}
        >
          Back
        </button>
        {activeStep < steps.length - 1 ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleNext}
            disabled={!canProceed}
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving ? "Submitting..." : "Review & Submit"}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileStepper;

