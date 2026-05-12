import React from "react";
import { useNavigate } from "react-router-dom";

const AwarenessScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="awareness-wrapper">

      <div className="awareness-left">

        <h1 className="question-title">
          Have you been diagnosed with hemophilia?
        </h1>

        <p className="question-sub">
          This helps us decide whether to collect your existing clinical details
          or guide you through an AI-based screening questionnaire.
        </p>

        <div className="button-stack">

          <button
            className="choice-btn primary"
            onClick={() => navigate("/hemophilia-details")}
          >
            Yes — Diagnosed
          </button>

          <button
            className="choice-btn"
            onClick={() => navigate("/chatbbot")}
          >
            No — Not diagnosed
          </button>

          <button
            className="choice-btn"
            onClick={() => navigate("/chatbbot")}
          >
            Unsure
          </button>

        </div>
      </div>

      

      <style>{`
      body{
      margin:0;
      padding:0;
      }

        .awareness-wrapper {
          min-height: 100vh;
          width: 140%;
          
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 60px 100px;
          background-image: url("/images/home-bg.png");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          color: black;
        }
          #root {
          width: 100%;
          height: 100%;
        }

        /* LEFT SIDE */
        .awareness-left {
        margin-bottom: 100px;
          width: 45%;
          max-width: 500px;
        }

        .question-title {
          font-size: 43px;
          font-weight: 600;
          margin-bottom: 20px;
          line-height: 1.3;
        }

        .question-sub {
          font-size: 20px;
          margin-bottom: 40px;
          color: black;
          line-height: 1.6;
        }

        .button-stack {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .choice-btn {
          padding: 16px 28px;
          border-radius: 30px;
          border: 1px solid rgba(255,255,255,0.4);
          background: linear-gradient(90deg,#4a7dfc,#5f8dff);
          color: black;
          font-size: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: left;
        }

        .choice-btn:hover {
          background: rgba(255,255,255,0.25);
          transform: translateY(-2px);
        }

        .choice-btn.primary {
          background: linear-gradient(90deg,#4a7dfc,#5f8dff);
          border: none;
          box-shadow: 0 12px 35px rgba(74,125,252,0.4);
        }

        .choice-btn.primary:hover {
          background: rgba(255,255,255,0.25);
          transform: translateY(-2px);
          box-shadow: 0 18px 45px rgba(74,125,252,0.6);
        }

        /* RIGHT SIDE */
        .awareness-right {
          width: 50%;
          display: flex;
          justify-content: center;
        }

        .awareness-right img {
          width: 100%;
          max-width: 500px;
        }

        /* RESPONSIVE */
        /* RESPONSIVE */

@media (max-width:1000px){

  .awareness-wrapper{
    flex-direction:column;
    text-align:center;
    padding:40px 25px;
  }

  .awareness-left{
    width:100%;
    max-width:420px;
  }

  .question-title{
    font-size:28px;
    line-height:1.3;
  }

  .question-sub{
    font-size:15px;
    margin-bottom:30px;
  }

  .button-stack{
    gap:14px;
  }

  .choice-btn{
    font-size:15px;
    padding:12px 18px;
    text-align:center;
  }

}

      `}</style>

    </div>
  );
};

export default AwarenessScreen;