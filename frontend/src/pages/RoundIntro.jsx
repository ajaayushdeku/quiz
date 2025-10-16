import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import rulesConfig from "../config/rulesConfig";
import "../styles/Round.css";

const RoundIntro = () => {
  const { quizType } = useParams();
  const navigate = useNavigate();
  const [showIntro, setShowIntro] = useState(true);

  const roundInfo = rulesConfig[quizType];

  if (!roundInfo) return <h2>Round not found</h2>;

  return (
    <section>
      {/* Round Screen */}
      {showIntro ? (
        <section className="main-container">
          <div className="content">
            <div className="round-number-container">
              <h1>{roundInfo.roundNumber}</h1>
              <div className="round-label">ROUND</div>
            </div>
            <div className="round-title-container">
              <p>{roundInfo.roundTitle}</p>
            </div>
          </div>
          <div className="round-next-btn-container">
            <button
              className="round-next-btn"
              onClick={() => setShowIntro(false)}
            >
              <FaArrowRight />
            </button>
          </div>
        </section>
      ) : (
        <div className="main-container" id="about">
          <div className="round-rules-content">
            <div className="rules-box">
              <div className="rules-heading">RULES</div>
              <div className="rules-list">
                {roundInfo.rules.map((rule, index) => (
                  <li key={index}>{rule}</li>
                ))}
              </div>
            </div>
          </div>
          <div className="round-next-btn-container">
            <button
              className="round-next-btn"
              onClick={() => navigate(`/quiz/${quizType}`)}
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default RoundIntro;
