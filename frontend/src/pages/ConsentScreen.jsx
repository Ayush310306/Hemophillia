import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apiClient";

const ConsentScreen = () => {
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleContinue = async () => {
    setError("");
    if (!agree) {
      setError("Please agree to continue.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/profile/consent", {
        consentDataCollection: true,
        consentAI: true,
        consentVideoMonitoring: true,
        privacyAccepted: true,
        termsAccepted: true,
      });
      navigate("/register/profile");
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Your session has ended. Please log in again.");
        navigate("/", { replace: true });
      } else {
        setError(
          err.response?.data?.message || "Failed to save consent. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Consent & Privacy</h2>
        <p className="card-subtitle">
          Please review the following information before continuing.
        </p>
      </div>
      <div style={{ display: "grid", gap: "1rem", marginBottom: "1rem" }}>
        <section>
          <h3 style={{ margin: 0, fontSize: "1rem" }}>Informed Data Collection</h3>
          <p style={{ fontSize: "0.9rem", marginTop: "0.25rem" }}>
            Your personal and clinical information will be collected to support
            hemophilia screening and care guidance. Data will be stored securely
            and used only for your assessment and follow-up care.
          </p>
        </section>
        <section>
          <h3 style={{ margin: 0, fontSize: "1rem" }}>AI-Based Assessment Consent</h3>
          <p style={{ fontSize: "0.9rem", marginTop: "0.25rem" }}>
            This app uses AI-based rules to provide screening guidance and risk
            stratification. It does not replace diagnosis by a qualified
            hematologist or medical professional.
          </p>
        </section>
        <section>
          <h3 style={{ margin: 0, fontSize: "1rem" }}>
            Camera / Video Exercise Monitoring
          </h3>
          <p style={{ fontSize: "0.9rem", marginTop: "0.25rem" }}>
            With your permission, future versions may use camera or video to
            monitor recommended exercises. No recordings will be used without your
            explicit consent.
          </p>
        </section>
      </div>
      <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />
        <span style={{ fontSize: "0.9rem" }}>
          I have read and understood the above information and I agree to proceed.
        </span>
      </label>
      {error && (
        <div style={{ color: "red", fontSize: "0.85rem", marginTop: "0.5rem" }}>
          {error}
        </div>
      )}
      <div className="btn-row">
        <button
          className="btn btn-primary"
          type="button"
          disabled={!agree || loading}
          onClick={handleContinue}
        >
          {loading ? "Saving..." : "I Agree & Continue"}
        </button>
      </div>
    </div>
  );
};

export default ConsentScreen;

