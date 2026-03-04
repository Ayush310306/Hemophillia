import React from "react";
import { useNavigate, Outlet } from "react-router-dom";

const Layout = () => {
  const navigate = useNavigate();

  const handleHome = () => {
    navigate("/awareness");
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/");
  };

  return (
    <div className="app-root">

      {/* NAVBAR */}
      <header className="app-header">

        <div className="nav-left">
          <div className="nav-logo">💙</div>
          <div className="nav-title">Hemophilia Diagnosis Application</div>
        </div>

        <div className="nav-right">
          <button className="nav-btn home" onClick={handleHome}>
            Home
          </button>

          <button className="nav-btn logout" onClick={handleLogout}>
            Logout
          </button>
        </div>

      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <span>
          This platform provides screening guidance only and does not replace medical
          diagnosis or care from a qualified professional.
        </span>
      </footer>


        <style>{`

  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    background: transparent;
  }

  * {
    box-sizing: border-box;
  }

  .app-root {
    min-height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    background: transparent;
  }

  /* NAVBAR */
  .app-header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 60px;
    background: #0492c2;
  }

  .nav-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .nav-logo {
    font-size: 22px;
  }

  .nav-title {
    font-size: 18px;
    font-weight: 600;
    color: white;
    font-size: 20px;
  }

  .nav-right {
    display: flex;
    gap: 15px;
  }

  .nav-btn {
    padding: 8px 20px;
    border-radius: 20px;
    border: none;
    font-size: 14px;
    cursor: pointer;
    transition: 0.3s ease;
  }

  .nav-btn.home {
    background: rgba(255,255,255,0.25);
    color: white;
    height: 36px;
    width: 100px;
    font-size: 20px;
  }

  .nav-btn.logout {
    background: linear-gradient(90deg,#4a7dfc,#5f8dff);
    color: white;
    height: 36px;
    width: 100px;
    font-size: 20px;
  }

  /* MAIN */
  .app-main {
    flex: 1;
    width: 100%;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
  }

  /* FOOTER FIX */
  .app-footer {
    width: 100%;
    padding: 12px 20px;
    font-size: 12px;
    text-align: center;
    background: transparent;   /* 🔥 Removed white strip */
    color: rgba(255,255,255,0.85);
  }

  @media (max-width: 768px) {
    .app-header {
      padding: 15px 20px;
    }

    .nav-btn {
      padding: 6px 14px;
      font-size: 12px;
    }
  }

`}</style>

    </div>
  );
};

export default Layout;