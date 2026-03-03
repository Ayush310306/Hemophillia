import React from "react";
import { useNavigate } from "react-router-dom";

const Layout = ({ children }) => {
  const navigate = useNavigate();

  const handleHome = () => {
    const token = localStorage.getItem("authToken");
    if (token) {
      navigate("/awareness");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="logo">AI Hemophilia Support</div>
        <button
          type="button"
          className="btn btn-header"
          onClick={handleHome}
        >
          Go Back to Homepage
        </button>
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">
        <span className="footer-disclaimer">
          This platform provides screening guidance only and does not replace medical
          diagnosis or care from a qualified professional.
        </span>
      </footer>
    </div>
  );
};

export default Layout;

