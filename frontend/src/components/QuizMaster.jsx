import { useState, useEffect, useRef } from "react";
import { FaDiamond } from "react-icons/fa6";
import logo from "../assets/images/logo.png";
import buzzer from "../assets/images/buzzer.png";
import "../styles/Quiz.css";
import "../styles/OptionQuiz.css";
import "../styles/ButtonQuiz.css";

import { useTypewriter } from "../hooks/useTypewriter";
import { useTimer } from "../hooks/useTimer";
import { useUIHelpers } from "../hooks/useUIHelpers";

// ---- Team config ----
const TEAM_NAMES = ["Alpha", "Bravo", "Charlie", "Delta"];
const TEAM_COLORS = {
  Alpha: "#f5003dff",
  Bravo: "#0ab9d4ff",
  Charlie: "#32be76ff",
  Delta: "#e5d51eff",
};

// ---- Quiz data ----
const multipleChoiceQuestions = [
  {
    id: "q1",
    category: "GK",
    question: "Which planet is known as the Red Planet?",
    options: [
      { id: "a", text: "Venus" },
      { id: "b", text: "Mars" },
      { id: "c", text: "Jupiter" },
      { id: "d", text: "Saturn" },
    ],
    correctOptionId: "b",
  },
  {
    id: "q2",
    category: "Math",
    question: "7 × 8 = ?",
    options: [
      { id: "a", text: "54" },
      { id: "b", text: "56" },
      { id: "c", text: "48" },
      { id: "d", text: "64" },
    ],
    correctOptionId: "b",
  },
];

const estimationQuestions = [
  {
    id: "e1",
    question: "Estimate the weight of this object in kg.",
    correctAnswer: 75,
  },
  {
    id: "e2",
    question: "Estimate the number of stars in the Milky Way.",
    correctAnswer: 100000000000,
  },
];

const buzzerQuestions = [
  {
    id: "b1",
    question: "What is the capital of Nepal?",
    correctAnswer: "Kathmandu",
  },
  { id: "b2", question: "The word 'Apple' is a?", correctAnswer: "Noun" },
];

const rapidfireQuestions = [
  { id: "r1", question: "Word class for 'quickly'?", correctAnswer: "Adverb" },
  { id: "r2", question: "2 + 2 = ?", correctAnswer: "4" },
];

const QuizMaster = () => {
  const { showToast } = useUIHelpers();

  // --- State to switch quiz rounds ---
  const [roundType, setRoundType] = useState("general"); // general, subject, estimation, buzzer, rapidfire
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [teamAnswers, setTeamAnswers] = useState(
    Object.fromEntries(TEAM_NAMES.map((team) => [team, ""]))
  );
  const [buzzerPressed, setBuzzerPressed] = useState(null);
  const [teamQueue, setTeamQueue] = useState([]);
  const [answerInput, setAnswerInput] = useState("");
  const [quizCompleted, setQuizCompleted] = useState(false);

  const qnContainerRef = useRef(null);

  // ---- get current question depending on round ----
  const currentQuestion = (() => {
    switch (roundType) {
      case "general":
      case "subject":
        return multipleChoiceQuestions[currentIndex];
      case "estimation":
        return estimationQuestions[currentIndex];
      case "buzzer":
        return buzzerQuestions[currentIndex];
      case "rapidfire":
        return rapidfireQuestions[currentIndex];
      default:
        return null;
    }
  })();

  const { displayedText } = useTypewriter(currentQuestion?.question || "", 50);

  // --- Generic next question ---
  const nextQuestion = () => {
    if (currentIndex + 1 >= getQuestionArray().length) {
      setQuizCompleted(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setAnswerInput("");
      setTeamAnswers(Object.fromEntries(TEAM_NAMES.map((team) => [team, ""])));
      setBuzzerPressed(null);
      setTeamQueue([]);
    }
  };

  function getQuestionArray() {
    switch (roundType) {
      case "general":
      case "subject":
        return multipleChoiceQuestions;
      case "estimation":
        return estimationQuestions;
      case "buzzer":
        return buzzerQuestions;
      case "rapidfire":
        return rapidfireQuestions;
      default:
        return [];
    }
  }

  // --- Handle Multiple Choice ---
  const handleOptionClick = (optionId) => {
    if (
      !currentQuestion ||
      roundType === "estimation" ||
      roundType === "buzzer" ||
      roundType === "rapidfire"
    )
      return;
    setSelectedAnswer(optionId);
    const isCorrect = optionId === currentQuestion.correctOptionId;
    showToast(isCorrect ? "✅ Correct!" : "❌ Wrong!");
    setTimeout(nextQuestion, 1500);
  };

  // --- Handle Estimation ---
  const handleTeamSubmit = (team) => {
    const answer = teamAnswers[team];
    if (!answer) return;
    showToast(`Team ${team} submitted`);
    if (Object.values(teamAnswers).every((a) => a)) {
      // find closest
      const correct = currentQuestion.correctAnswer;
      const closest = Object.entries(teamAnswers).reduce((best, [t, a]) => {
        const diff = Math.abs(parseFloat(a) - correct);
        if (!best || diff < best.diff) return { team: t, diff };
        return best;
      }, null);
      showToast(`Team ${closest.team} was closest!`);
      setTimeout(nextQuestion, 1500);
    }
  };

  // --- Handle Buzzer ---
  const handleBuzzer = (team) => {
    if (!buzzerPressed) {
      setBuzzerPressed(team);
      setTeamQueue([team]);
      showToast(`Team ${team} pressed the buzzer!`);
    } else if (!teamQueue.includes(team)) {
      setTeamQueue((prev) => [...prev, team]);
      showToast(`Team ${team} pressed too!`);
    }
  };

  const handleBuzzerSubmit = () => {
    if (!buzzerPressed) return;
    const isCorrect =
      answerInput.trim().toLowerCase() ===
      currentQuestion.correctAnswer.toLowerCase();
    showToast(
      isCorrect
        ? `✅ Correct! Team ${buzzerPressed}`
        : `❌ Wrong! Team ${buzzerPressed}`
    );
    setAnswerInput("");
    nextQuestion();
  };

  // --- Handle RapidFire ---
  const handleRapidSubmit = () => {
    const isCorrect =
      answerInput.trim().toLowerCase() ===
      currentQuestion.correctAnswer.toLowerCase();
    showToast(isCorrect ? "✅ Correct!" : "❌ Wrong!");
    setAnswerInput("");
    nextQuestion();
  };

  return (
    <section className="quiz-container">
      <header className="quiz-header">
        <div className="toast-msg detail-info">
          Quiz Round: {roundType.toUpperCase()}
        </div>
        <img src={logo} className="quiz-logo" alt="logo" />
      </header>

      {!quizCompleted && currentQuestion && (
        <section className="quiz-questions">
          <div className="questions-container" ref={qnContainerRef}>
            <div className="qn">{displayedText}</div>
          </div>

          {/* Multiple Choice Options */}
          {(roundType === "general" || roundType === "subject") && (
            <div className="quiz-options">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt.id}
                  className="option-btn"
                  onClick={() => handleOptionClick(opt.id)}
                  disabled={!!selectedAnswer}
                >
                  <FaDiamond />
                  <h3>{opt.id.toUpperCase()}:</h3>
                  <p>{opt.text}</p>
                </button>
              ))}
            </div>
          )}

          {/* Estimation Inputs */}
          {roundType === "estimation" &&
            TEAM_NAMES.map((team) => (
              <div key={team} style={{ margin: "1rem 0" }}>
                <label style={{ color: TEAM_COLORS[team] }}>
                  {team} Answer:
                </label>
                <input
                  value={teamAnswers[team]}
                  onChange={(e) =>
                    setTeamAnswers((prev) => ({
                      ...prev,
                      [team]: e.target.value,
                    }))
                  }
                  placeholder={`${team} estimate`}
                />
                <button onClick={() => handleTeamSubmit(team)}>Submit</button>
              </div>
            ))}

          {/* Buzzer */}
          {roundType === "buzzer" && (
            <>
              <div className="buzzer-btn-container">
                {TEAM_NAMES.map((team) => (
                  <button
                    key={team}
                    style={{ background: TEAM_COLORS[team], margin: "0.5rem" }}
                    onClick={() => handleBuzzer(team)}
                  >
                    Team {team} <img src={buzzer} style={{ width: "30px" }} />
                  </button>
                ))}
              </div>
              {buzzerPressed && (
                <div style={{ marginTop: "1rem" }}>
                  <input
                    value={answerInput}
                    onChange={(e) => setAnswerInput(e.target.value)}
                    placeholder={`Team ${buzzerPressed} answer`}
                  />
                  <button onClick={handleBuzzerSubmit}>Submit</button>
                </div>
              )}
            </>
          )}

          {/* RapidFire */}
          {roundType === "rapidfire" && (
            <div style={{ marginTop: "1rem" }}>
              <input
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value)}
                placeholder="Enter your answer"
              />
              <button onClick={handleRapidSubmit}>Submit</button>
            </div>
          )}
        </section>
      )}

      {quizCompleted && (
        <div className="finished-msg">
          <h1>Quiz Finished!</h1>
          <button
            onClick={() => {
              setCurrentIndex(0);
              setQuizCompleted(false);
            }}
          >
            Restart
          </button>
        </div>
      )}

      <div style={{ marginTop: "2rem" }}>
        <h3>Switch Round</h3>
        {["general", "subject", "estimation", "buzzer", "rapidfire"].map(
          (r) => (
            <button
              key={r}
              onClick={() => {
                setRoundType(r);
                setCurrentIndex(0);
                setQuizCompleted(false);
                setSelectedAnswer(null);
                setTeamAnswers(
                  Object.fromEntries(TEAM_NAMES.map((t) => [t, ""]))
                );
                setBuzzerPressed(null);
                setTeamQueue([]);
                setAnswerInput("");
              }}
              style={{ margin: "0.3rem" }}
            >
              {r.toUpperCase()}
            </button>
          )
        )}
      </div>
    </section>
  );
};

export default QuizMaster;
