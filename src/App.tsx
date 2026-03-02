import React from "react";
import { HemophiliaChatbot } from "./HemophiliaChatbot";

const App: React.FC = () => {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-header-content">
          <div className="app-logo" aria-hidden="true">
            <span className="app-logo-icon">⚕️</span>
          </div>
          <div>
            <h1 className="app-title">Hemophilia Care Centre</h1>
            <p className="app-subtitle">AI-Based Support &amp; Symptom Assessment</p>
          </div>
        </div>
      </header>
      <main className="app-main">
        <HemophiliaChatbot />
      </main>
      <footer className="app-footer">
        <p>
          This is a screening and support tool. It does not replace medical diagnosis.
          Always consult your hematologist or healthcare provider.
        </p>
      </footer>
    </div>
  );
};

export default App;

