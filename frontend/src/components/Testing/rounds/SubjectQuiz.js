import React, { useState, useEffect } from "react";
import { BiShow } from "react-icons/bi";
import "../../styles/Quiz.css";
import "../../styles/OptionQuiz.css";

import { useQuestionManager } from "../../hooks/useQuestionManager";
import { useTeamQueue } from "../../hooks/useTeamQueue";
import { useTimer } from "../../hooks/useTimer";
import { useAnswerHandler } from "../../hooks/useAnswerHandler";
import { useUIHelpers } from "../../hooks/useUIHelpers";
import { useTypewriter } from "../../hooks/useTypewriter";

import Button from "../common/Button";
import FinishDisplay from "../common/FinishDisplay";

import TeamDisplay from "../quiz/TeamDisplay";
import QuestionCard from "../quiz/QuestionCard";
import OptionList from "../quiz/OptionList";
import TimerControls from "../quiz/TimerControls";

import { formatTime } from "../../utils/formatTime";
import rulesConfig from "../../config/rulesConfig";

// TOTAL teams
const TOTAL_TEAMS = 4;
const TEAM_NAMES = ["Alpha", "Bravo", "Charlie", "Delta"]; // text-based team names
const { settings } = rulesConfig.subjectquiz;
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

const SubjectQuiz = ({ onFinish }) => {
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

  const {
    timeRemaining,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    setIsRunning,
  } = useTimer(TEAM_TIME_LIMIT, true);

  const { selectedAnswer, selectAnswer, resetAnswer } = useAnswerHandler(
    currentQuestion.correctOptionId
  );

  const { displayedText } = useTypewriter(currentQuestion?.question || "", 40);

  const [quizCompleted, setQuizCompleted] = useState(false);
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

      nextQuestion();
      resetTimer(TEAM_TIME_LIMIT);
      startTimer();
      setIsRunning(true);
      resetAnswer();
    }, 1500);
  };

  const handlePass = () => {
    if (!secondHand) {
      setSecondHand(true);
      resetTimer(PASS_TIME_LIMIT);
      startTimer();
      const nextTeam = passToNextTeam();
      showToast(`Passed to Team ${nextTeam}`);
    } else {
      setSecondHand(false);
      nextQuestion();
      resetTimer(TEAM_TIME_LIMIT);
      startTimer();
    }

    if (isLastQuestion) {
      setQuizCompleted(true);
      pauseTimer();
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        handlePass();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeTeam, secondHand, currentQuestion]);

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
      {/* Team Display */}
      <TeamDisplay
        activeTeam={activeTeam}
        secondHand={secondHand}
        handLabel={handLabel}
        timeRemaining={timeRemaining}
        TEAM_COLORS={TEAM_COLORS}
        formatTime={formatTime}
      />

      {!quizCompleted ? (
        <>
          <section className="quiz-questions">
            <div className="questions-container">
              <div className="qn">
                <div className="quiz-category">{currentQuestion.category}</div>
                {displayedText}
              </div>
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
                  disabled={!!selectedAnswer}
                >
                  <FaDiamond />
                  <h3>{opt.id.toUpperCase()}:</h3>
                  <p>{opt.text}</p>
                </button>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="finished-msg">
          <h1>Quiz Finished!</h1>
          <p>No Active Team. Move to Next Quiz.</p>
          <button onClick={onFinish} className="next-quiz-btn">
            NEXT QUIZ
          </button>
        </div>
      )}

      <div id="toast-container"></div>
    </section>
  );
};

export default SubjectQuiz;
