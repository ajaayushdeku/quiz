import React, { useEffect, useState } from "react";
import "../../styles/Quiz.css";
import "../../styles/OptionQuiz.css";

import { useUIHelpers } from "../../hooks/useUIHelpers";
import { useTypewriter } from "../../hooks/useTypewriter";
import { useQuestionManager } from "../../hooks/useQuestionManager";

import Button from "../common/Button";
import TeamDisplay from "../quiz/TeamDisplay";
import QuestionCard from "../quiz/QuestionCard";
import FinishDisplay from "../common/FinishDisplay";
import TeamAnswerBoxes from "../quiz/TeamAnswerBoxes";

const TEAM_NAMES = ["Alpha", "Bravo", "Charlie", "Delta"];
const TEAM_COLORS = {
  Alpha: "#f5003dff",
  Bravo: "#0ab9d4ff",
  Charlie: "#32be76ff",
  Delta: "#e5d51eff",
};

// Sample questions
const quizData = [
  {
    id: "q1",
    category: "Estimation",
    question: "Estimate the weight of this object in kg.",
    options: [
      { id: "a", text: "50" },
      { id: "b", text: "60" },
      { id: "c", text: "75" },
      { id: "d", text: "90" },
    ],
    correctOptionId: "c",
    points: 10,
    mediaType: "video",
    mediaUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    mediaFile: null,
    round: "Estimation",
  },
  {
    id: "q2",
    category: "Estimation",
    question: "Estimate the number of stars in the Milky Way.",
    options: [
      { id: "a", text: "1000000000" },
      { id: "b", text: "10000000000" },
      { id: "c", text: "100000000000" },
      { id: "d", text: "1000000000000" },
    ],
    correctOptionId: "c",
    points: 10,
    mediaType: "image",
    mediaUrl: "https://dummyimage.com/800x150/000/fff.png&text=Stars+Image",
    mediaFile: null,
    round: "Estimation",
  },
  {
    id: "q3",
    category: "Estimation",
    question: "Estimate the speed of a cheetah in km/h.",
    options: [
      { id: "a", text: "60" },
      { id: "b", text: "80" },
      { id: "c", text: "100" },
      { id: "d", text: "120" },
    ],
    correctOptionId: "c",
    points: 10,
    mediaType: "image",
    mediaUrl: "https://dummyimage.com/800x150/000/fff.png&text=Cheetah+Speed",
    mediaFile: null,
    round: "Estimation",
  },
];

const EstimationQuiz = ({ onFinish }) => {
  const { showToast } = useUIHelpers();

  const [quesFetched, setQuesFetched] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/questions");
        console.log("Response status: ", res.status);

        const resData = await res.json();
        console.log("Data received: ", resData);

        const quest = resData.data || resData;

        // Map DB data to required format
        const formatted = quest.map((q) => ({
          id: q._id,
          category: q.category || "General",
          question: q.text || q.question || "No question provided",
          options: (q.options || []).map((opt, idx) => ({
            id: String.fromCharCode(97 + idx), // 'a', 'b', ...
            text: typeof opt === "string" ? opt : opt.text || "",
          })),
          correctOptionId: String.fromCharCode(
            97 + (q.options || []).indexOf(q.correctAnswer)
          ),
          points: q.points || 10,
          mediaType: q.mediaType || q.media?.type || "none",
          mediaUrl: q.mediaUrl || q.media?.url || "",
          round: q.round?.name || "General",
        }));

        // Filter only questions with media
        // Filter only Estimation round AND numeric answers
        const estimationNumericQuestions = formatted.filter((q) => {
          const correctOption = q.options.find(
            (opt) => opt.id === q.correctOptionId
          );
          return (
            q.round === "Estimation" &&
            correctOption &&
            !isNaN(parseFloat(correctOption.text)) // numeric check
          );
        });

        console.log("Estimation questions: ", estimationNumericQuestions);
        setQuesFetched(estimationNumericQuestions);
      } catch (error) {
        console.error("Fetch Error: ", error);
      }
    };
    fetchData();
  }, []);

  const { currentQuestion, nextQuestion, isLastQuestion } =
    useQuestionManager(quesFetched);

  const [quizCompleted, setQuizCompleted] = useState(false);
  const [questionDisplay, setQuestionDisplay] = useState(false); // new state

  const [teamAnswers, setTeamAnswers] = useState(
    Object.fromEntries(TEAM_NAMES.map((team) => [team, ""]))
  );

  const { displayedText } = useTypewriter(currentQuestion?.question || "", 40);

  // const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  // const currentQuestion = quizData[currentQuestionIndex];

  // Move to next question
  const moveToNextQuestion = () => {
    if (isLastQuestion) {
      setQuizCompleted(true);
    } else {
      nextQuestion();
      setTeamAnswers(Object.fromEntries(TEAM_NAMES.map((team) => [team, ""])));
      setQuestionDisplay(false);
    }
  };

  // Handle input
  const handleAnswerChange = (team, value) =>
    setTeamAnswers((prev) => ({ ...prev, [team]: value }));

  // Handle Answer Submit
  const handleSubmit = (team) => {
    const answer = teamAnswers[team].trim();
    if (!answer) return;

    const nextAnswers = { ...teamAnswers, [team]: answer };
    setTeamAnswers(nextAnswers);

    const allSubmitted = Object.values(nextAnswers).every(
      (ans) => ans.trim() !== ""
    );

    if (allSubmitted) {
      // Find numeric value of correct answer
      const correctOption = currentQuestion.options.find(
        (opt) => opt.id === currentQuestion.correctOptionId
      );
      const correctAnswerValue = parseFloat(correctOption.text);

      // Calculate the closest difference
      let minDiff = Infinity;
      Object.values(nextAnswers).forEach((ans) => {
        const diff = Math.abs(parseFloat(ans) - correctAnswerValue);
        if (diff < minDiff) minDiff = diff;
      });

      // Find all teams with this closest difference
      const closestTeams = Object.entries(nextAnswers)
        .filter(
          ([_, ans]) =>
            Math.abs(parseFloat(ans) - correctAnswerValue) === minDiff
        )
        .map(([t]) => t);

      // Show toast with all closest teams
      showToast(
        `Team${closestTeams.length > 1 ? "s" : ""} ${closestTeams.join(", ")} ${
          closestTeams.length > 1 ? "were" : "was"
        } closest!`
      );

      setTimeout(() => moveToNextQuestion(), 2500);
    } else {
      showToast(`Team ${team} submitted their answer`);
    }
  };

  // SHIFT key to show question
  useEffect(() => {
    const onKey = (e) => {
      if (e.shiftKey && !questionDisplay) {
        e.preventDefault();
        setQuestionDisplay(true);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [questionDisplay]);

  useEffect(() => {
    const details = document.getElementsByClassName("detail-info");
    Array.from(details).forEach(
      (el) => (el.style.display = quizCompleted ? "none" : "block")
    );
  }, [quizCompleted]);

  return (
    <div className="quiz-container">
      {/* Team display */}
      <TeamDisplay
        teams={TEAM_NAMES}
        TEAM_COLORS={TEAM_COLORS}
        toastMessage="Press 'Submit' to submit your answer"
        estimationEnable={true}
        timeRemaining={0}
      />

      {!quizCompleted ? (
        !questionDisplay ? (
          <div className="centered-control">
            <Button
              className="start-question-btn"
              onClick={() => setQuestionDisplay(true)}
            >
              Show Question
            </Button>
          </div>
        ) : (
          <>
            {currentQuestion && questionDisplay ? (
              <>
                {/* Question */}
                <QuestionCard
                  displayedText={`Q${
                    quesFetched.indexOf(currentQuestion) + 1
                  }. ${displayedText ?? ""}`}
                  mediaType={currentQuestion.mediaType}
                  mediaUrl={currentQuestion.mediaUrl}
                />

                {/* Estimation input per team */}
                <TeamAnswerBoxes
                  teamNames={TEAM_NAMES}
                  teamColors={TEAM_COLORS}
                  teamAnswers={teamAnswers}
                  handleAnswerChange={handleAnswerChange}
                  handleSubmit={handleSubmit}
                />

                <Button
                  className="next-question-btn"
                  onClick={moveToNextQuestion}
                  children="NEXT QUESTION"
                />
              </>
            ) : (
              <p className="text-gray-400 mt-4">Loading questions...</p>
            )}
          </>
        )
      ) : (
        <FinishDisplay
          onFinish={onFinish}
          message="Estimation Round Finished!"
        />
      )}

      <div id="toast-container"></div>
    </div>
  );
};

export default EstimationQuiz;
