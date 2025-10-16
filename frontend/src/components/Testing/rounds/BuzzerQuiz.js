import { useEffect, useState } from "react";
import logo from "../../assets/images/logo.png";
import "../../styles/ButtonQuiz.css";
import "../../styles/Quiz.css";
import { useTypewriter } from "../../hooks/useTypewriter";
import { useTimer } from "../../hooks/useTimer";
import { useQuestionManager } from "../../hooks/useQuestionManager";
import { useUIHelpers } from "../../hooks/useUIHelpers";
import { formatTime } from "../../utils/formatTime";
import rulesConfig from "../../config/rulesConfig";
import buzzer from "../../assets/images/buzzer.png";

const { settings } = rulesConfig.buzzerquiz;
const TIMER = settings.timerPerTeam;
const QUESTION_TOTAL_TIME = settings.questionTotalTime;

const TEAM_NAMES = ["Alpha", "Bravo", "Charlie", "Delta"];

const TEAM_COLORS = {
  Alpha: "#f5003dff",
  Bravo: "#0ab9d4ff",
  Charlie: "#32be76ff",
  Delta: "#e5d51eff",
};

const quizData = [
  {
    id: "q1",
    category: "General",
    question:
      "What is the word class for the underlined word? The acute shortage of the fertilizers is sure to cost the farmers heavy.",
    correctAnswer: "Adjective",
  },
  {
    id: "q2",
    category: "Chemistry",
    question:
      "If atomic weight of C and S are 12 and 32 respectively, then an atom of S is _______ times heavier than atom of C.",
    correctAnswer: "2.67",
  },
  {
    id: "q3",
    category: "Math",
    question: "The imaginary part of a complex number is: ___________",
    correctAnswer: "Coefficient of i",
  },
  {
    id: "q4",
    category: "Programming",
    question: "Which function is used to write in a file in C programming?",
    correctAnswer: "fprintf",
  },
  {
    id: "q5",
    category: "Geography",
    question: "What is the capital of Nepal?",
    correctAnswer: "Kathmandu",
  },
];

const BuzzerQuiz = ({ onFinish }) => {
  const { showToast } = useUIHelpers();

  const {
    questions,
    currentQuestion,
    currentQuestionIndex,
    nextQuestion,
    isLastQuestion,
  } = useQuestionManager(quizData);

  const { timeRemaining, isRunning, startTimer, pauseTimer, resetTimer } =
    useTimer(TIMER, false);

  const { displayedText } = useTypewriter(currentQuestion?.question || "", 50);

  const [teamAnswer, setTeamAnswer] = useState("");
  const [questionAnswered, setQuestionAnswered] = useState(false);
  const [buzzerPressed, setBuzzerPressed] = useState(null);
  const [teamQueue, setTeamQueue] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleBuzzer = (teamName) => {
    if (!buzzerPressed) {
      setBuzzerPressed(teamName);
      setTeamQueue([teamName]);
      resetTimer(TIMER);
      startTimer();
      showToast(`Team ${teamName} pressed the buzzer!`);
    } else if (!teamQueue.includes(teamName)) {
      setTeamQueue((prev) => [...prev, teamName]);
      showToast(`Team ${teamName} pressed too!`);
    }
  };

  const moveToNextTeamOrQuestion = () => {
    if (teamQueue.length > 1) {
      const [, ...rest] = teamQueue;
      setBuzzerPressed(rest[0]);
      setTeamQueue(rest);
      resetTimer(TIMER);
      startTimer();
      setTeamAnswer("");
      showToast(`Team ${rest[0]} now answers!`);
    } else {
      if (isLastQuestion) {
        setQuizCompleted(true);
        pauseTimer();
        return;
      }

      nextQuestion();
      setBuzzerPressed(null);
      setTeamQueue([]);
      setTeamAnswer("");
      resetTimer(0);
      pauseTimer();
      setQuestionAnswered(false);
    }
  };

  const handleSubmit = () => {
    if (!buzzerPressed) return;

    const isCorrect =
      teamAnswer.trim().toLowerCase() ===
      currentQuestion.correctAnswer.toLowerCase();

    if (isCorrect) {
      showToast(`✅ Correct! Team ${buzzerPressed} answered right.`);
      setQuestionAnswered(true);
      setTeamQueue([]);
      setBuzzerPressed(null);
      pauseTimer();

      setTimeout(() => {
        if (isLastQuestion) {
          setQuizCompleted(true);
        } else {
          nextQuestion();
          setQuestionAnswered(false);
          resetTimer(0);
          setTeamAnswer("");
        }
      }, 1500);
    } else {
      showToast(`❌ Wrong! Team ${buzzerPressed} answered incorrectly.`);
      moveToNextTeamOrQuestion();
    }

    setTeamAnswer("");
  };

  const handleAnswerChange = (e) => setTeamAnswer(e.target.value);

  useEffect(() => {
    const details = document.getElementsByClassName("detail-info");
    if (quizCompleted) {
      Array.from(details).forEach((el) => {
        el.style.display = "none";
      });
    } else {
      Array.from(details).forEach((el) => {
        el.style.display = "block";
      });
    }
  }, [quizCompleted]);

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <div className="toast-msg detail-info">
          Press 'Buzzer' to Answer The Question
        </div>

        <div style={{ textAlign: "center" }}>
          <div className="quiz-team-details">
            <h2
              className="team-name detail-info"
              style={{ color: TEAM_COLORS[buzzerPressed] }}
            >
              Team {buzzerPressed || "-"}
            </h2>

            <div
              className="quiz-timer detail-info"
              style={{ color: timeRemaining <= 5 ? "#ff4d6d" : "white" }}
            >
              ⏱ : {timeRemaining > 0 ? formatTime(timeRemaining) : "--"}
            </div>
          </div>

          <div className="hand-notifier first-hand detail-info">
            Answer Question within 10 seconds
          </div>
        </div>

        <img src={logo} className="quiz-logo" alt="logo" />
      </header>

      {!quizCompleted ? (
        <>
          <section className="quiz-questions">
            <div className="questions-container">
              <div className="qn">
                Q{currentQuestionIndex + 1}. {displayedText}
              </div>
            </div>
          </section>

          {buzzerPressed && !questionAnswered && (
            <section className="quiz-answer">
              <input
                className="answer-input"
                value={teamAnswer}
                onChange={handleAnswerChange}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="Enter your answer"
              />
              <button className="submit-btn" onClick={handleSubmit}>
                Submit
              </button>
            </section>
          )}

          <section className="buzzer-btn-container">
            {TEAM_NAMES.map((teamName) => (
              <button
                key={teamName}
                className="buzzer-btn"
                onClick={() => handleBuzzer(teamName)}
                disabled={
                  buzzerPressed &&
                  buzzerPressed !== teamName &&
                  teamQueue.includes(teamName)
                }
                style={{ background: TEAM_COLORS[teamName] }}
              >
                Team {teamName}{" "}
                <img
                  src={buzzer}
                  style={{
                    fontSize: "2rem",
                    width: "2.5vw",
                    color: "white",
                    textAlign: "center",
                  }}
                />
              </button>
            ))}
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
    </div>
  );
};

export default BuzzerQuiz;
