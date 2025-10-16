import { useState, useEffect } from "react";
import { FaDiamond, FaPause, FaPlay } from "react-icons/fa6";
import { VscDebugRestart } from "react-icons/vsc";
import { BiShow } from "react-icons/bi";
import logo from "../../assets/images/logo.png";
import "../../styles/Quiz.css";
import "../../styles/OptionQuiz.css";

import { useQuestionManager } from "../../hooks/useQuestionManager";
import { useTeamQueue } from "../../hooks/useTeamQueue";
import { useTimer } from "../../hooks/useTimer";
import { useAnswerHandler } from "../../hooks/useAnswerHandler";
import { useUIHelpers } from "../../hooks/useUIHelpers";
import { formatTime } from "../../utils/formatTime";
import rulesConfig from "../../config/rulesConfig";
import { useTypewriter } from "../../hooks/useTypewriter";

const TOTAL_TEAMS = 4;
const TEAM_NAMES = ["Alpha", "Bravo", "Charlie", "Delta"]; // text-based team names
const { settings } = rulesConfig.generalquiz;
const TEAM_TIME_LIMIT = settings.teamTimeLimit;
const PASS_TIME_LIMIT = settings.passTimeLimit;
const TEAM_COLORS = {
  Alpha: "#f5003dff",
  Bravo: "#0ab9d4ff",
  Charlie: "#32be76ff",
  Delta: "#e5d51eff",
};

const quizData = [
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
    points: 10,
    mediaType: "image",
    mediaUrl: "https://example.com/mars.jpg",
    mediaFile: null,
    round: "General",
  },
  {
    id: "q2",
    category: "Maths",
    question: "What is the value of 7 × 8?",
    options: [
      { id: "a", text: "54" },
      { id: "b", text: "56" },
      { id: "c", text: "48" },
      { id: "d", text: "64" },
    ],
    correctOptionId: "b",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    mediaFile: null,
    round: "General",
  },
  {
    id: "q3",
    category: "Physics",
    question: "What is the SI unit of force?",
    options: [
      { id: "a", text: "Joule" },
      { id: "b", text: "Watt" },
      { id: "c", text: "Newton" },
      { id: "d", text: "Pascal" },
    ],
    correctOptionId: "c",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    mediaFile: null,
    round: "Subjective",
  },
  {
    id: "q4",
    category: "Chemistry",
    question: "What is the chemical formula for water?",
    options: [
      { id: "a", text: "CO2" },
      { id: "b", text: "H2O" },
      { id: "c", text: "O2" },
      { id: "d", text: "NaCl" },
    ],
    correctOptionId: "b",
    points: 10,
    mediaType: "image",
    mediaUrl: "https://example.com/water.jpg",
    mediaFile: null,
    round: "Subjective",
  },
  {
    id: "q5",
    category: "GK",
    question: "Who wrote the play 'Romeo and Juliet'?",
    options: [
      { id: "a", text: "William Shakespeare" },
      { id: "b", text: "Charles Dickens" },
      { id: "c", text: "Leo Tolstoy" },
      { id: "d", text: "Mark Twain" },
    ],
    correctOptionId: "a",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    mediaFile: null,
    round: "Estimation",
  },
  {
    id: "q6",
    category: "Maths",
    question: "What is the square root of 144?",
    options: [
      { id: "a", text: "10" },
      { id: "b", text: "11" },
      { id: "c", text: "12" },
      { id: "d", text: "14" },
    ],
    correctOptionId: "c",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    mediaFile: null,
    round: "Estimation",
  },
  {
    id: "q7",
    category: "Physics",
    question: "Light travels fastest in which medium?",
    options: [
      { id: "a", text: "Glass" },
      { id: "b", text: "Air" },
      { id: "c", text: "Vacuum" },
      { id: "d", text: "Water" },
    ],
    correctOptionId: "c",
    points: 10,
    mediaType: "video",
    mediaUrl: "https://example.com/light.mp4",
    mediaFile: null,
    round: "RapidFire",
  },
  {
    id: "q8",
    category: "Chemistry",
    question: "Which gas is produced when hydrochloric acid reacts with zinc?",
    options: [
      { id: "a", text: "Oxygen" },
      { id: "b", text: "Nitrogen" },
      { id: "c", text: "Hydrogen" },
      { id: "d", text: "Carbon dioxide" },
    ],
    correctOptionId: "c",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    mediaFile: null,
    round: "Buzzer",
  },
];

const GeneralQuiz = ({ onFinish }) => {
  const { showToast } = useUIHelpers();

  const { currentQuestion, nextQuestion, isLastQuestion } =
    useQuestionManager(quizData);

  const {
    activeTeam,
    secondHand,
    goToNextTeam,
    passToNextTeam,
    setSecondHand,
  } = useTeamQueue({
    totalTeams: TOTAL_TEAMS,
    teamNames: TEAM_NAMES,
    maxQuestionsPerTeam: 2,
  });

  const { timeRemaining, isRunning, startTimer, pauseTimer, resetTimer } =
    useTimer(TEAM_TIME_LIMIT, true);

  const { selectedAnswer, status, selectAnswer, resetAnswer } =
    useAnswerHandler(currentQuestion.correctOptionId);

  const { displayedText } = useTypewriter(currentQuestion?.question || "", 40);

  const [quizCompleted, setQuizCompleted] = useState(false);
  const [questionDisplay, setQuestionDisplay] = useState(false);

  const handLabel = secondHand ? "Second-hand Question" : "First-hand Question";

  useEffect(() => {
    if (!isRunning && timeRemaining === 0) handlePass();
  }, [isRunning, timeRemaining]);

  const handleOptionSelection = (optionId) => {
    selectAnswer(optionId);
    pauseTimer();

    showToast(
      optionId === currentQuestion.correctOptionId
        ? "✅ Correct!"
        : "❌ Wrong Answer!"
    );

    setTimeout(() => {
      if (!secondHand) {
        setSecondHand(false);
        goToNextTeam();
      } else {
        setSecondHand(false);
      }

      if (isLastQuestion) {
        setQuizCompleted(true);
        pauseTimer();
      } else {
        nextQuestion();
        resetTimer(TEAM_TIME_LIMIT);
        pauseTimer();
        resetAnswer();
      }

      setQuestionDisplay(false);
    }, 1500);
  };

  const handlePass = () => {
    if (!questionDisplay) return;

    if (!secondHand) {
      setSecondHand(true);
      resetTimer(PASS_TIME_LIMIT);
      startTimer();
      const nextTeam = passToNextTeam();
      showToast(`Passed to Team ${nextTeam}`);
    } else {
      setSecondHand(false);
      if (isLastQuestion) {
        setQuizCompleted(true);
        pauseTimer();
      } else {
        nextQuestion();
        resetTimer(TEAM_TIME_LIMIT);
        startTimer();
      }
    }

    setQuestionDisplay(false);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" && questionDisplay) {
        e.preventDefault();
        handlePass();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeTeam, secondHand, currentQuestion, questionDisplay]);

  const getOptionClassName = (optionId) => {
    if (!selectedAnswer) return "option-btn";
    if (optionId === currentQuestion.correctOptionId)
      return "option-btn option-correct";
    if (
      optionId === selectedAnswer &&
      optionId !== currentQuestion.correctOptionId
    )
      return "option-btn option-wrong";
    return "option-btn option-dim";
  };

  useEffect(() => {
    const details = document.getElementsByClassName("detail-info");
    Array.from(details).forEach((el) => {
      el.style.display = quizCompleted ? "none" : "block";
    });
  }, [quizCompleted]);

  return (
    <section className="quiz-container">
      <header className="quiz-header">
        <div className="toast-msg detail-info">
          Press 'Space' to Pass The Question
        </div>
        <div style={{ textAlign: "center" }}>
          <div className="quiz-team-details">
            <h2
              className="team-name detail-info"
              style={{
                color: TEAM_COLORS[activeTeam],
                textShadow: `0 0 2.5px ${TEAM_COLORS[activeTeam]}, 0 0 2.5px ${TEAM_COLORS[activeTeam]}`,
              }}
            >
              Team {activeTeam}
            </h2>
            <div
              className="quiz-timer detail-info"
              style={{ color: timeRemaining <= 15 ? "#ff4d6d" : "white" }}
            >
              ⏱ : {formatTime(timeRemaining)}
            </div>
          </div>
          <div
            className={
              secondHand
                ? "hand-notifier second-hand detail-info"
                : "hand-notifier first-hand detail-info"
            }
          >
            {handLabel} - Team {activeTeam}
          </div>
        </div>
        <img src={logo} className="quiz-logo" alt="logo" />
      </header>

      {!quizCompleted ? (
        !questionDisplay ? (
          <div className="centered-control">
            <button
              className="start-question-btn"
              onClick={() => {
                setQuestionDisplay(true);
                startTimer();
              }}
            >
              Show Question <BiShow className="icon" />
            </button>
          </div>
        ) : (
          <>
            <section className="quiz-questions">
              <div className="questions-container">
                <div className="qn">{displayedText}</div>
                <img
                  src="https://dummyimage.com/800x150/000/fff.png&text=Question+Image"
                  alt="Question Image"
                  className="quiz-image disable"
                />
              </div>
            </section>

            <section className="quiz-options">
              <div className="options-row">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.id}
                    className={getOptionClassName(opt.id)}
                    onClick={() => handleOptionSelection(opt.id)}
                    disabled={!!selectedAnswer || !isRunning}
                  >
                    <FaDiamond />
                    <h3>{opt.id.toUpperCase()} :</h3>
                    <p>{opt.text}</p>
                  </button>
                ))}
              </div>
            </section>
          </>
        )
      ) : (
        <div className="finished-msg">
          <h1>Quiz Finished!</h1>
          <p>No Active Team. Move to Next Quiz.</p>
          <button onClick={onFinish} className="next-quiz-btn">
            NEXT QUIZ
          </button>
        </div>
      )}

      <div className="time-controls detail-info">
        <div className="time-controls-list">
          <button
            onClick={startTimer}
            disabled={isRunning}
            className="time-controls-btn"
          >
            <FaPlay />
          </button>
          <button
            onClick={pauseTimer}
            disabled={!isRunning}
            className="time-controls-btn"
          >
            <FaPause />
          </button>
          <button
            onClick={() =>
              resetTimer(secondHand ? PASS_TIME_LIMIT : TEAM_TIME_LIMIT)
            }
            className="time-controls-btn"
          >
            <VscDebugRestart />
          </button>
        </div>
      </div>

      <div id="toast-container"></div>
    </section>
  );
};

export default GeneralQuiz;
