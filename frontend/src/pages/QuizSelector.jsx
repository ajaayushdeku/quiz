import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import "../styles/Quiz.css";

const QuizSelector = () => {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  // Replace this with actual logged-in quiz master ID
  const quizMasterId = "68f0b9a1f27b092f96b07a9f";

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await fetch(
          `http://localhost:4000/api/quizzes?creator=${quizMasterId}`
        );
        const data = await res.json();
        setQuizzes(data);
      } catch (err) {
        console.error("Error fetching quizzes:", err);
      }
    };

    fetchQuizzes();
  }, [quizMasterId]);

  const handleSelectQuiz = (quizId) => {
    navigate(`/roundselect/${quizId}`);
  };

  return (
    <section className="create-quiz-round">
      <h2>Your Quizzes</h2>
      <div className="round-details section-box">
        {quizzes.length === 0 ? (
          <p>No quizzes found. Please create one first.</p>
        ) : (
          <ul className="quiz-list">
            {quizzes.map((quiz) => (
              <li key={quiz._id} className="quiz-item">
                <h3>{quiz.name}</h3>

                {/* Rounds */}
                {quiz.rounds && quiz.rounds.length > 0 && (
                  <div className="quiz-rounds">
                    <strong>Rounds:</strong>
                    <ul>
                      {quiz.rounds.map((round) => (
                        <li key={round._id}>{round.name}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Teams */}
                {quiz.teams && quiz.teams.length > 0 && (
                  <div className="quiz-teams">
                    <strong>Teams:</strong>
                    <ul>
                      {quiz.teams.map((team) => (
                        <li key={team._id}>{team.name}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button
                  className="primary-btn"
                  onClick={() => handleSelectQuiz(quiz._id)}
                >
                  Select
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default QuizSelector;
