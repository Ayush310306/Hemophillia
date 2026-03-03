import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apiClient";

const AuthScreen = () => {
  const [mode, setMode] = useState("register");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const payload =
        mode === "login"
          ? { email, password }
          : { fullName, email, password };
      const res = await api.post(endpoint, payload);

      if (mode === "login") {
        localStorage.setItem("authToken", res.data.token);
        navigate("/consent");
      } else {
        // After registration, ask the user to log in explicitly
        setMode("login");
        setPassword("");
        setInfo("Registration successful. Please log in with your email and password.");
      }
    } catch (err) {
      if (!err.response) {
        setError(
          "Unable to reach the server. Please make sure the backend is running on port 5000."
        );
      } else {
        setError(err.response.data?.message || "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Welcome to AI Hemophilia Support</h2>
        <p className="card-subtitle">
          Login or create an account to begin your screening and care journey.
        </p>
      </div>
      <div className="tabs">
        <button
          type="button"
          className={`tab ${mode === "login" ? "active" : ""}`}
          onClick={() => setMode("login")}
        >
          Login
        </button>
        <button
          type="button"
          className={`tab ${mode === "register" ? "active" : ""}`}
          onClick={() => setMode("register")}
        >
          Register
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        {info && (
          <div style={{ color: "#065f46", fontSize: "0.85rem", marginBottom: "0.5rem" }}>
            {info}
          </div>
        )}
        {mode === "register" && (
          <div className="form-row">
            <div className="form-field">
              <label>Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required={mode === "register"}
              />
            </div>
          </div>
        )}
        <div className="form-row">
          <div className="form-field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>
        {error && (
          <div style={{ color: "red", fontSize: "0.85rem", marginTop: "0.5rem" }}>
            {error}
          </div>
        )}
        <div className="btn-row">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AuthScreen;

