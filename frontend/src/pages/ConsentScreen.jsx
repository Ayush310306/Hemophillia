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
  <div className="consent-page">
    <div className="consent-card">

      <div className="card-header">
        <h2>Consent & Privacy</h2>
        <p>Please review the following information before continuing.</p>
      </div>

      <div className="content-section">

        <div className="section">
          <h3>Informed Data Collection</h3>
          <p>
            Your personal and clinical information will be collected to support
            hemophilia screening and care guidance. Data will be stored securely
            and used only for your assessment and follow-up care.
          </p>
        </div>

        <div className="section">
          <h3>AI-Based Assessment Consent</h3>
          <p>
            This app uses AI-based rules to provide screening guidance and risk
            stratification. It does not replace diagnosis by a qualified
            hematologist or medical professional.
          </p>
        </div>

        <div className="section">
          <h3>Camera / Video Exercise Monitoring</h3>
          <p>
            With your permission, future versions may use camera or video to
            monitor recommended exercises. No recordings will be used without your
            explicit consent.
          </p>
        </div>

      </div>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />
        <span className="read-above">
          I have read and understood the above information and I agree to proceed.
        </span>
        
        
      </label>
      <br></br>

      {error && <div className="error">{error}</div>}

      <button
        className="continue-btn"
        disabled={!agree || loading}
        onClick={handleContinue}
      >
        {loading ? "Saving..." : "I Agree & Continue"}
      </button>
    </div>

    <style>{`
    
      .consent-page {
        min-height: 100vh;
        width: 100%;
        margin: 0;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #eef4ff, #dce9ff);
        padding: 40px 20px;
      }

      .consent-card {
        width: 850px;
        max-width: 95%;
        height: 700px;
        padding: 50px;
        border-radius: 20px;
        background: rgba(255,255,255,0.7);
        backdrop-filter: blur(18px);
        box-shadow: 0 40px 100px rgba(0,0,0,0.12);
        border: 1px solid rgba(255,255,255,0.4);
      }

      .card-header h2 {
        margin: 0;
        font-size: 28px;
        color: #163b63;
      }

      .card-header p {
        margin-top: 8px;
        font-size: 14px;
        color: #6c8aa8;
      }

      .content-section {
        margin-top: 30px;
        display: flex;
        flex-direction: column;
        gap: 25px;
      }

      .section h3 {
        margin: 0;
        font-size: 16px;
        color: #0b3a66;
      }

      .section p {
        margin-top: 6px;
        font-size: 16px;
        color: #4f6f91;
        line-height: 1.6;
      }

      .checkbox-row {
        margin-top: 30px;
        display: flex;
        gap: 10px;
        align-items: flex-start;
        font-size: 16px;
        color: #4f6f91;
      }

      .checkbox-row input {
        margin-top: 4px;
      }

      .continue-btn {
        margin-top: 25px;
        width: 100%;
        padding: 14px;
        border-radius: 8px;
        font-size: 17px;
        background: linear-gradient(90deg, #4a7dfc, #5f8dff);
        border: none;
        color: white;
        cursor: pointer;
        transition: 0.2s ease;
      }

      .continue-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 25px rgba(74,125,252,0.3);
      }

      .continue-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }

      .error {
        margin-top: 10px;
        font-size: 15px;
        color: red;
      }
        .read-above{
        font-size: 17px;
        }

      /* MOBILE */
@media (max-width:768px){

  .consent-page{
    padding:20px 12px;
    align-items:flex-start;
  }

  .consent-card{
    padding:28px 20px;
    min-height:auto;
    max-height:90vh;
    overflow-y:auto;
    border-radius:18px;

    display:flex;
    flex-direction:column;
  }

  .card-header h2{
    font-size:24px;
    text-align:center;
  }

  .card-header p{
    text-align:center;
  }

  .section h3{
    font-size:15px;
  }

  .section p{
    font-size:14px;
    line-height:1.5;
  }

  .checkbox-row{
    font-size:14px;
    gap:10px;
    margin-top:20px;
  }

  /* BUTTON FIX */

  .continue-btn{
    margin-top:25px;
    width:100%;
    padding:14px;
    font-size:16px;
    border-radius:12px;

    background:linear-gradient(90deg,#4a7dfc,#5f8dff);
    border:none;
    color:white;
  }

}
    `}</style>
  </div>
);
};

export default ConsentScreen;

