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
import FinishDisplay from "../common/FinishDisplay";
import BuzzerButton from "../quiz/BuzzerButton";
import QuestionCard from "../quiz/QuestionCard";
import TeamDisplay from "../quiz/TeamDisplay";
import Button from "../common/Button";
import AnswerTextBox from "../common/AnswerTextBox";

const { settings } = rulesConfig.buzzerquiz;
const TIMER = settings.timerPerTeam;

const TEAM_NAMES = ["Alpha", "Bravo", "Charlie", "Delta"];
const TEAM_COLORS = {
  Alpha: "#f5003dff",
  Bravo: "#0ab9d4ff",
  Charlie: "#32be76ff",
  Delta: "#e5d51eff",
};

// Updated quiz data in general quiz format
const quizData = [
  {
    id: "q1",
    category: "General",
    question:
      "What is the word class for the underlined word? The acute shortage of the fertilizers is sure to cost the farmers heavy.",
    options: [
      { id: "a", text: "Noun" },
      { id: "b", text: "Adjective" },
      { id: "c", text: "Verb" },
      { id: "d", text: "Adverb" },
    ],
    correctOptionId: "b",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    round: "General",
  },
  {
    id: "q2",
    category: "Chemistry",
    question:
      "If atomic weight of C and S are 12 and 32 respectively, then an atom of S is _______ times heavier than atom of C.",
    options: [
      { id: "a", text: "2.5" },
      { id: "b", text: "2.67" },
      { id: "c", text: "3" },
      { id: "d", text: "3.2" },
    ],
    correctOptionId: "b",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    round: "General",
  },
  {
    id: "q3",
    category: "Math",
    question: "The imaginary part of a complex number is: ___________",
    options: [
      { id: "a", text: "Real part" },
      { id: "b", text: "Coefficient of i" },
      { id: "c", text: "Magnitude" },
      { id: "d", text: "Phase" },
    ],
    correctOptionId: "b",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    round: "General",
  },
  {
    id: "q4",
    category: "Programming",
    question: "Which function is used to write in a file in C programming?",
    options: [
      { id: "a", text: "scanf" },
      { id: "b", text: "printf" },
      { id: "c", text: "fprintf" },
      { id: "d", text: "fscanf" },
    ],
    correctOptionId: "c",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    round: "General",
  },
  {
    id: "q5",
    category: "Geography",
    question: "What is the capital of Nepal?",
    options: [
      { id: "a", text: "Pokhara" },
      { id: "b", text: "Biratnagar" },
      { id: "c", text: "Kathmandu" },
      { id: "d", text: "Lalitpur" },
    ],
    correctOptionId: "c",
    points: 10,
    mediaType: "none",
    mediaUrl: "",
    round: "General",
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

  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [questionAnswered, setQuestionAnswered] = useState(false);
  const [buzzerPressed, setBuzzerPressed] = useState(null);
  const [teamQueue, setTeamQueue] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleBuzzer = (teamName) => {
    if (teamQueue.includes(teamName)) return;

    setTeamQueue((prevQueue) => {
      const newQueue = [...prevQueue, teamName];
      if (!buzzerPressed) {
        setBuzzerPressed(teamName);
        resetTimer(TIMER);
        startTimer();
        showToast(`Team ${teamName} pressed the buzzer!`);
      } else {
        showToast(`Team ${teamName} pressed too!`);
      }
      return newQueue;
    });
  };

  const moveToNextTeamOrQuestion = () => {
    if (teamQueue.length > 1) {
      const [, ...rest] = teamQueue;
      setBuzzerPressed(rest[0]);
      setTeamQueue(rest);
      resetTimer(TIMER);
      startTimer();
      setSelectedAnswer("");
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
      setSelectedAnswer("");
      resetTimer(0);
      setQuestionAnswered(false);
    }
  };

  const handleSubmit = () => {
    if (!buzzerPressed) return;

    const isCorrect = selectedAnswer === currentQuestion.correctOptionId;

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
          setSelectedAnswer("");
        }
      }, 1500);
    } else {
      showToast(`❌ Wrong! Team ${buzzerPressed} answered incorrectly.`);
      moveToNextTeamOrQuestion();
    }

    setSelectedAnswer("");
  };

  const handleAnswerChange = (e) => setSelectedAnswer(e.target.value);

  useEffect(() => {
    if (isRunning && timeRemaining === 0 && buzzerPressed) {
      showToast(`⏰ Time's up! Team ${buzzerPressed} missed their turn.`);
      moveToNextTeamOrQuestion();
    }
  }, [timeRemaining, isRunning, buzzerPressed]);

  return (
    <div className="quiz-container">
      <TeamDisplay
        teams={TEAM_NAMES}
        TEAM_COLORS={TEAM_COLORS}
        toastMessage="Press 'Buzzer' to Answer the Question"
        timeRemaining={timeRemaining}
        activeTeam={buzzerPressed}
        headMessage="Answer Question within 10 seconds"
      />

      {!quizCompleted ? (
        <>
          <QuestionCard
            displayedText={`Q${currentQuestionIndex + 1}. ${displayedText}`}
            category={currentQuestion.category}
          />

          {buzzerPressed && !questionAnswered && (
            <AnswerTextBox
              value={selectedAnswer}
              onChange={handleAnswerChange}
              onSubmit={handleSubmit}
              placeholder="Enter your answer"
            />
          )}

          <BuzzerButton
            teamNames={TEAM_NAMES}
            teamColors={TEAM_COLORS}
            buzzerIcon={buzzer}
            buzzerPressed={buzzerPressed}
            teamQueue={teamQueue}
            handleBuzzer={handleBuzzer}
          />

          <Button
            className="next-question-btn"
            onClick={() => {
              if (!isLastQuestion) {
                nextQuestion();
                setQuestionAnswered(false);
                setSelectedAnswer("");
                setTeamQueue([]);
              } else {
                setQuizCompleted(true);
              }
            }}
            children="NEXT QUESTION"
          />
        </>
      ) : (
        <FinishDisplay onFinish={onFinish} message="Buzzer Round Finished!" />
      )}

      <div id="toast-container"></div>
    </div>
  );
};

export default BuzzerQuiz;
