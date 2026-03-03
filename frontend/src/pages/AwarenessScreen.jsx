import React from "react";
import { useNavigate } from "react-router-dom";

const AwarenessScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="card awareness-card">
      <div className="card-header">
        <h2 className="card-title">Have you been diagnosed with hemophilia?</h2>
        <p className="card-subtitle">
          This helps us decide whether to collect your existing clinical details or guide you
          through an AI-based screening questionnaire.
        </p>
      </div>
      <div className="awareness-actions">
        <button
          type="button"
          className="btn btn-choice"
          onClick={() => navigate("/hemophilia-details")}
        >
          Yes – Diagnosed
        </button>
        <button
          type="button"
          className="btn btn-choice-secondary"
          onClick={() => navigate("/chatbot")}
        >
          No – Not diagnosed
        </button>
        <button
          type="button"
          className="btn btn-choice-secondary"
          onClick={() => navigate("/chatbot")}
        >
          Unsure
        </button>
      </div>
    </div>
  );
};

export default AwarenessScreen;

