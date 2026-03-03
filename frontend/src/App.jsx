import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthScreen from "./pages/AuthScreen";
import ConsentScreen from "./pages/ConsentScreen";
import ProfileStepper from "./pages/ProfileStepper";
import AwarenessScreen from "./pages/AwarenessScreen";
import HemophiliaDetailsScreen from "./pages/HemophiliaDetailsScreen";
import ChatbotScreen from "./pages/ChatbotScreen";
import ScreeningResultScreen from "./pages/ScreeningResultScreen";
import CareGuidanceScreen from "./pages/CareGuidanceScreen";
import InfoChatbotScreen from "./pages/InfoChatbotScreen";
import Layout from "./components/Layout";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<AuthScreen />} />
        <Route path="/consent" element={<ConsentScreen />} />
        <Route path="/register/profile" element={<ProfileStepper />} />
        <Route path="/awareness" element={<AwarenessScreen />} />
        <Route path="/hemophilia-details" element={<HemophiliaDetailsScreen />} />
        <Route path="/chatbot" element={<ChatbotScreen />} />
        <Route path="/screening-result/:id" element={<ScreeningResultScreen />} />
        <Route path="/care-guidance" element={<CareGuidanceScreen />} />
        <Route path="/info-chatbot" element={<InfoChatbotScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;

