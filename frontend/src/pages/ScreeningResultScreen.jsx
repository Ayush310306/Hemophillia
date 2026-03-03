import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../apiClient";

const ScreeningResultScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/chatbot/screening/${id}`);
        setSession(res.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load screening result. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleDownload = () => {
    const token = localStorage.getItem("authToken");
    const url = `http://localhost:5000/api/reports/screening/${id}/pdf`;
    // Use a hidden link so we can pass Authorization header via query not possible;
    // for simplicity here, we open in a new tab and rely on cookie-less header not needed.
    // If backend requires header, this could be proxied via the frontend server.
    window.open(url, "_blank");
  };

  const riskBadgeClass = () => {
    if (!session) return "badge-low";
    switch (session.riskLevel) {
      case "High":
        return "badge-high";
      case "Moderate":
        return "badge-moderate";
      case "Emergency":
        return "badge-emergency";
      default:
        return "badge-low";
    }
  };

  if (loading) {
    return (
      <div className="card">
        <p>Loading screening result...</p>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="card">
        <p style={{ color: "red" }}>{error || "Result not found."}</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Your Screening Outcome</h2>
        <p className="card-subtitle">
          This summary is based on your answers and helps guide next steps.
        </p>
      </div>
      <div style={{ marginBottom: "1rem" }}>
        <span className={`badge ${riskBadgeClass()}`}>
          Risk: {session.riskLevel}
        </span>
        <span style={{ marginLeft: "0.75rem", fontSize: "0.9rem" }}>
          Total score: {session.totalScore}
        </span>
        {session.emergencyFlag && (
          <div style={{ marginTop: "0.5rem", color: "#b91c1c" }}>
            URGENT MEDICAL ATTENTION REQUIRED – please go to the nearest
            emergency department.
          </div>
        )}
      </div>
      {session.summaryText && (
        <section style={{ marginBottom: "1rem" }}>
          <h3 style={{ fontSize: "1rem" }}>Key reasons detected</h3>
          <p style={{ fontSize: "0.9rem" }}>{session.summaryText}</p>
        </section>
      )}
      {session.recommendation && (
        <section style={{ marginBottom: "1rem" }}>
          <h3 style={{ fontSize: "1rem" }}>Recommended next steps</h3>
          <p style={{ fontSize: "0.9rem" }}>{session.recommendation}</p>
        </section>
      )}
      {Array.isArray(session.suggestedTests) &&
        session.suggestedTests.length > 0 && (
          <section style={{ marginBottom: "1rem" }}>
            <h3 style={{ fontSize: "1rem" }}>Suggested laboratory tests</h3>
            <ul style={{ fontSize: "0.9rem" }}>
              {session.suggestedTests.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}
      <p className="disclaimer">
        This chatbot provides screening guidance and does not replace medical
        diagnosis.
      </p>
      <div className="btn-row">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/care-guidance")}
        >
          View Care Guidance
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleDownload}
        >
          Download PDF Report
        </button>
      </div>
    </div>
  );
};

export default ScreeningResultScreen;

