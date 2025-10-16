import { useRef, useState, useEffect } from "react";
import logo from "../../assets/images/logo.png";
import "../../styles/Quiz.css";
import "../../styles/ButtonQuiz.css";

import { useTimer } from "../../hooks/useTimer";
import { useAnswerHandler } from "../../hooks/useAnswerHandler";
import { useUIHelpers } from "../../hooks/useUIHelpers";
import { useQuestionManager } from "../../hooks/useQuestionManager";
import { useTypewriter } from "../../hooks/useTypewriter";
import rulesConfig from "../../config/rulesConfig";
import { formatTime } from "../../utils/formatTime";

const { settings } = rulesConfig.rapidfirequiz;
const INITIAL_TIMER = settings.roundTime;

const quizData = [
  {
    id: "q1",
    question:
      "What is the word class for the underlined word? The acute shortage of the fertilizers is sure to cost the farmers heavy.",
    correctAnswer: "Adjective",
    category: "English",
  },
  {
    id: "q2",
    question:
      "The pressure exerted by air is 1 torr. What is the equivalent pressure?",
    correctAnswer: "133.3 Pa",
    category: "Physics",
  },
  {
    id: "q3",
    question:
      "If atomic weight of C and S are 12 and 32 respectively, then an atom of S is _______ times heavier than atom of C.",
    correctAnswer: "2.67",
    category: "Chemistry",
  },
  {
    id: "q4",
    question: "The imaginary part of a complex number is: ___________",
    correctAnswer: "Coefficient of i",
    category: "Mathematics",
  },
  {
    id: "q5",
    question: "Which function is used to write in a file in C programming?",
    correctAnswer: "fprintf",
    category: "Computer Science",
  },
  {
    id: "q6",
    question: "Equivalent weight of K2Cr2O7 in an acidic medium is?",
    correctAnswer: "49",
    category: "Chemistry",
  },
  {
    id: "q7",
    question:
      "In how many ways can the letters of the word 'SUNDAY' be arranged?",
    correctAnswer: "720",
    category: "Mathematics",
  },
];

const RapidFireQuiz = ({ onFinish }) => {
  const { showToast } = useUIHelpers();
  const qnContainerRef = useRef(null);

  // --- Hooks
  const { currentQuestion, nextQuestion, isLastQuestion } =
    useQuestionManager(quizData);

  const { selectedAnswer, selectAnswer, resetAnswer } = useAnswerHandler(
    currentQuestion.correctAnswer
  );

  const { timeRemaining, startTimer, pauseTimer, resetTimer, isRunning } =
    useTimer(INITIAL_TIMER, true);

  const { displayedText, isTyping } = useTypewriter(
    currentQuestion?.question || "",
    10
  );

  const [passCount, setPassCount] = useState(0);
  const [finishQus, setFinishQus] = useState(false);
  const [answerInput, setAnswerInput] = useState("");
  const [quizCompleted, setQuizCompleted] = useState(false);

  // ---- Scroll to latest question
  useEffect(() => {
    if (qnContainerRef.current) {
      const container = qnContainerRef.current;
      container.scrollTop = container.scrollHeight;
    }
  }, [passCount]);

  // ---- Pass question
  const handlePass = () => {
    if (passCount + 1 >= quizData.length) {
      setFinishQus(true);
      pauseTimer();
    } else {
      setPassCount((prev) => prev + 1);
      setAnswerInput("");
      nextQuestion();
    }

    if (isLastQuestion) {
      setQuizCompleted(true);
      pauseTimer();
    }
  };

  // ---- Answer submit
  const handleInputChange = (e) => setAnswerInput(e.target.value);

  const handleSubmit = () => {
    const currentQ = quizData[passCount];
    const isCorrect =
      answerInput.trim().toLowerCase() === currentQ.correctAnswer.toLowerCase();
    showToast(isCorrect ? "✅ Correct!" : "❌ Wrong Answer!");

    // Highlight input
    const inputEl = document.querySelector(".answer-input");
    if (inputEl) {
      inputEl.classList.add(isCorrect ? "correct-answer" : "wrong-answer");
      setTimeout(
        () => inputEl.classList.remove("correct-answer", "wrong-answer"),
        1500
      );
    }

    handlePass();
    setAnswerInput("");
    resetAnswer();
  };

  // ---- SPACE key for pass
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        handlePass();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [passCount]);

  useEffect(() => {
    const details = document.getElementsByClassName("detail-info");
    if (quizCompleted) {
      Array.from(details).forEach((el) => {
        el.style.display = "none";
      });
    } else {
      Array.from(details).forEach((el) => {
        el.style.display = "block"; // show again if not completed
      });
    }
  }, [quizCompleted]);

  return (
    <section className="quiz-container">
      {/* Header */}
      <header className="quiz-header">
        <div className="toast-msg detail-info">
          Press 'Space' to Pass The Question
        </div>

        <div style={{ textAlign: "center" }}>
          <div className="quiz-team-details">
            <h2 className="team-name detail-info">Team -</h2>

            <div
              className="quiz-timer detail-info"
              style={{ color: timeRemaining <= 30 ? "#ff4d6d" : "white" }}
            >
              ⏱ : {formatTime(timeRemaining)}
            </div>
          </div>

          <div className="hand-notifier first-hand detail-info">
            Answer Question one at a time
          </div>
        </div>

        <img src={logo} className="quiz-logo" alt="logo" />
      </header>

      {!finishQus ? (
        <>
          {" "}
          {/* Questions */}
          <section className="quiz-questions">
            <div className="questions-container" ref={qnContainerRef}>
              {quizData.slice(0, passCount + 1).map((ques, index) => (
                <div key={ques.id} className="qn">
                  Q{index + 1}.{" "}
                  {index === passCount ? displayedText : ques.question}
                </div>
              ))}
            </div>
          </section>
          {/* Answer Input */}
          <section>
            <div className="answer-container">
              <input
                className="answer-input"
                placeholder="Enter your answer here"
                value={answerInput}
                onChange={handleInputChange}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />
            </div>
          </section>
          {/* Buttons */}
          <section className="quiz-btns">
            <div className="button-row">
              <button className="submit-btn" onClick={handleSubmit}>
                <p>Submit</p>
              </button>
              <button className="pass-btn" onClick={handlePass}>
                <p>Pass</p>
              </button>
            </div>
          </section>
        </>
      ) : (
        <div className="finished-msg">
          <h1>Question Finished!</h1>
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

export default RapidFireQuiz;
