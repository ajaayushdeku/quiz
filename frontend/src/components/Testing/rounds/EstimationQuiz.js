import { useState, useEffect } from "react";
import logo from "../../assets/images/logo.png";
import "../../styles/ButtonQuiz.css";
import "../../styles/Quiz.css";
import { useTypewriter } from "../../hooks/useTypewriter";
import { useUIHelpers } from "../../hooks/useUIHelpers";

const TEAM_NAMES = ["Alpha", "Bravo", "Charlie", "Delta"];

const TEAM_COLORS = {
  Alpha: "#f5003dff",
  Bravo: "#0ab9d4ff",
  Charlie: "#32be76ff",
  Delta: "#e5d51eff",
};

// Sample questions with image/video
const quizData = [
  {
    id: "q1",
    category: "Estimation",
    question: "Estimate the weight of this object in kg.",
    media: "https://www.w3schools.com/html/mov_bbb.mp4",
    mediaType: "video",
    correctAnswer: 75,
  },
  {
    id: "q2",
    category: "Estimation",
    question: "Estimate the number of stars in the Milky Way.",
    media: "https://dummyimage.com/800x150/000/fff.png&text=Stars+Image",
    mediaType: "image",
    correctAnswer: 100000000000,
  },
  {
    id: "q3",
    category: "Estimation",
    question: "Estimate the speed of a cheetah in km/h.",
    media: "https://dummyimage.com/800x150/000/fff.png&text=Cheetah+Speed",
    mediaType: "image",
    correctAnswer: 100,
  },
];

const EstimationQuiz = ({ onFinish }) => {
  const { showToast } = useUIHelpers();

  // States
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [teamAnswers, setTeamAnswers] = useState(
    Object.fromEntries(TEAM_NAMES.map((team) => [team, ""]))
  );

  const [quizCompleted, setQuizCompleted] = useState(false);

  const [teamScores, setTeamScores] = useState(
    Object.fromEntries(TEAM_NAMES.map((team) => [team, 0]))
  );

  const currentQuestion = quizData[currentQuestionIndex];

  const { displayedText, isTyping } = useTypewriter(
    currentQuestion.question,
    40
  );

  // Move to next question
  const moveToNextQuestion = () => {
    if (currentQuestionIndex + 1 < quizData.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);

      setTeamAnswers(Object.fromEntries(TEAM_NAMES.map((team) => [team, ""])));
    } else {
      setQuizCompleted(true);
    }
  };

  // Handle team input (only updates the value, doesn't auto-move)
  const handleAnswerChange = (team, value) => {
    setTeamAnswers((prev) => ({ ...prev, [team]: value }));
  };

  // Handle submit per team
  const handleSubmit = (team) => {
    const answer = teamAnswers[team].trim();
    if (!answer) return;

    // Build updated answers in one shot
    const nextAnswers = { ...teamAnswers, [team]: answer };
    setTeamAnswers(nextAnswers);

    // Check if all submitted
    const allSubmitted = Object.values(nextAnswers).every(
      (ans) => ans.trim() !== ""
    );

    if (allSubmitted) {
      // All teams done → check winner
      const correctAnswer = currentQuestion.correctAnswer; // sample
      const closest = Object.entries(nextAnswers).reduce((best, [t, ans]) => {
        const diff = Math.abs(parseInt(ans) - correctAnswer);
        if (!best || diff < best.diff) return { team: t, diff };
        return best;
      }, null);

      showToast(`Team ${closest.team} was closest!`);
      setTimeout(() => moveToNextQuestion(), 1500);
    } else {
      // Only show once when *this* team submits
      showToast(`Team ${team} submitted their answer`);
    }
  };

  return (
    <div className="quiz-container">
      {/* Header */}
      <header className="quiz-header">
        <div className="toast-msg detail-info">
          Press 'Submit' to Submit The Answer
        </div>

        <div style={{ textAlign: "center" }}>
          <div className="quiz-team-details">
            <h2 className="team-name detail-info"></h2>

            <div className="quiz-timer detail-info" style={{ color: "white" }}>
              ⏱ :
            </div>
          </div>

          <div className="hand-notifier first-hand">
            Write the answer on the team respective text box.
          </div>
        </div>

        <img src={logo} className="quiz-logo" alt="logo" />
      </header>

      {!quizCompleted ? (
        <>
          <section className="quiz-questions">
            <div className="questions-container">
              <div className="qn">
                {displayedText}{" "}
                {currentQuestion.mediaType === "image" && (
                  <img
                    src={currentQuestion.media}
                    alt="Question Media"
                    className="quiz-image"
                    style={{ marginTop: "2rem" }}
                  />
                )}
                {currentQuestion.mediaType === "video" && (
                  <video
                    src={currentQuestion.media}
                    controls
                    className="quiz-video"
                    style={{ marginTop: "2rem" }}
                  />
                )}
              </div>
            </div>
          </section>

          <section className="quiz-estimate">
            {TEAM_NAMES.map((team) => (
              <div
                key={team}
                style={{ margin: "10px 0" }}
                className="estimate-boxes"
              >
                <label
                  style={{ color: TEAM_COLORS[team] }}
                  className=" team-name"
                >
                  {team} Answer :
                </label>
                <div className="answer-container">
                  <textarea
                    value={teamAnswers[team]}
                    onChange={(e) => handleAnswerChange(team, e.target.value)}
                    placeholder={`${team}, Enter Your Estimate`}
                  />
                  <button
                    type="button"
                    className="submit-button"
                    onClick={() => handleSubmit(team)}
                    disabled={teamAnswers[team].trim() === ""}
                  >
                    Submit
                  </button>
                </div>
              </div>
            ))}
          </section>
        </>
      ) : (
        <div className="finished-msg">
          <h1>Estimation Round Finished!</h1>
          <button onClick={onFinish} className="next-quiz-btn">
            NEXT QUIZ
          </button>
        </div>
      )}
      <div id="toast-container"></div>
    </div>
  );
};

export default EstimationQuiz;
