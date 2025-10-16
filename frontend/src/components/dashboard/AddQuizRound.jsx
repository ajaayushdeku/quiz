import React, { useState } from "react";
import "../../styles/Quiz.css";
import Button from "../common/Button";

const AddQuizRound = () => {
  const [timerFor, setTimerFor] = useState("per-round");
  const rounds = ["General", "Subjective", "Estimation", "RapidFire", "Buzzer"];
  const allTeams = ["Alpha", "Bravo", "Charlie", "Delta", "Echo", "Foxtrot"];
  const [numTeams, setNumTeams] = useState(0);
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [numRounds, setNumRounds] = useState(1);
  const [roundData, setRoundData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentRoundIndex, setCurrentRoundIndex] = useState(null);
  const [selectedQuestions, setSelectedQuestions] = useState([]);

  // Example JSON question list
  const questionList = [
    { id: 1, question: "What is the capital of Nepal?", category: "Geography" },
    {
      id: 2,
      question: "What is H2O commonly known as?",
      category: "Chemistry",
    },
    {
      id: 3,
      question: "Who developed the theory of relativity?",
      category: "Physics",
    },
    { id: 4, question: "What is 2 + 2 * 2?", category: "Math" },
    {
      id: 5,
      question: "Which planet is known as the Red Planet?",
      category: "Astronomy",
    },
  ];

  const handleTeamChange = (team) => {
    if (selectedTeams.includes(team)) {
      setSelectedTeams(selectedTeams.filter((t) => t !== team));
    } else {
      if (selectedTeams.length < numTeams) {
        setSelectedTeams([...selectedTeams, team]);
      }
    }
  };

  const handleNumRoundsChange = (value) => {
    const val = parseInt(value) || 0;
    setNumRounds(val);
    const roundsArray = Array.from({ length: val }, () => ({
      roundName: "",
      timerFor: "per-round",
      timer: 0,
      roundType: "",
      passEnabled: false,
      pointReduction: false,
      questions: [],
    }));
    setRoundData(roundsArray);
  };

  const handleRoundChange = (index, key, value) => {
    const newData = [...roundData];
    newData[index][key] = value;
    setRoundData(newData);
  };

  const openQuestionSelector = (index) => {
    setCurrentRoundIndex(index);
    setSelectedQuestions(roundData[index].questions.map((q) => q.id) || []);
    setShowModal(true);
  };

  const toggleQuestionSelect = (questionId) => {
    if (selectedQuestions.includes(questionId)) {
      setSelectedQuestions(selectedQuestions.filter((id) => id !== questionId));
    } else {
      setSelectedQuestions([...selectedQuestions, questionId]);
    }
  };

  const addSelectedQuestions = () => {
    const newData = [...roundData];
    const selected = questionList.filter((q) =>
      selectedQuestions.includes(q.id)
    );
    newData[currentRoundIndex].questions = selected;
    setRoundData(newData);
    setShowModal(false);
  };

  return (
    <>
      {/* Create Quiz Section */}
      <section className="create-quiz-round">
        <h2>Create Quiz</h2>
        <div className="round-details section-box">
          <h3>Quiz Details</h3>

          <label>
            Quiz Name:
            <input type="text" placeholder="Enter Quiz name" />
          </label>

          <label>
            Number of Rounds:
            <input
              type="number"
              placeholder="Rounds"
              min={1}
              value={numRounds}
              onChange={(e) => handleNumRoundsChange(e.target.value)}
            />
          </label>

          <label>
            Number of Teams:
            <input
              type="number"
              placeholder="Teams"
              min={1}
              max={allTeams.length}
              value={numTeams}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 0;
                setNumTeams(val);
                if (selectedTeams.length > val) {
                  setSelectedTeams(selectedTeams.slice(0, val));
                }
              }}
            />
          </label>

          <div className="team-selection round-rules ">
            <h4>Select Teams (max {numTeams})</h4>
            {allTeams.map((team) => (
              <label key={team}>
                <input
                  type="checkbox"
                  checked={selectedTeams.includes(team)}
                  onChange={() => handleTeamChange(team)}
                  disabled={
                    !selectedTeams.includes(team) &&
                    selectedTeams.length >= numTeams
                  }
                />
                {team}
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Round Sections */}
      {roundData.map((round, index) => (
        <section key={index} className="create-quiz-round">
          <h2>Create Round {index + 1}</h2>

          <div className="round-details section-box">
            <h3>Round Details</h3>

            <label>
              Round Name:
              <input
                type="text"
                placeholder="Enter round name"
                value={round.roundName}
                onChange={(e) =>
                  handleRoundChange(index, "roundName", e.target.value)
                }
              />
            </label>

            <label>
              Time Limit:
              <select
                value={round.timerFor}
                onChange={(e) =>
                  handleRoundChange(index, "timerFor", e.target.value)
                }
                className="form-select"
              >
                <option value="per-round">Per Round</option>
                <option value="per-question">Per Question</option>
              </select>
            </label>

            <label>
              Timer (sec):
              <input
                type="number"
                value={round.timer}
                onChange={(e) =>
                  handleRoundChange(index, "timer", e.target.value)
                }
              />
            </label>

            <label>
              Round Type:
              <select
                className="form-select"
                value={round.roundType}
                onChange={(e) =>
                  handleRoundChange(index, "roundType", e.target.value)
                }
              >
                <option value="">Select Round</option>
                {rounds.map((rou) => (
                  <option key={rou} value={rou}>
                    {rou}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="round-rules section-box">
            <h3>Rules & Options</h3>
            <label>
              <input
                type="checkbox"
                checked={round.passEnabled}
                onChange={(e) =>
                  handleRoundChange(index, "passEnabled", e.target.checked)
                }
              />
              Enable Pass Functionality
            </label>
            <label>
              <input
                type="checkbox"
                checked={round.pointReduction}
                onChange={(e) =>
                  handleRoundChange(index, "pointReduction", e.target.checked)
                }
              />
              Enable Point Reduction
            </label>

            <button
              className="primary-btn"
              onClick={() => openQuestionSelector(index)}
            >
              Select Questions
            </button>

            {round.questions.length > 0 && (
              <div className="selected-questions">
                <h3>Selected Questions:</h3>
                <ul>
                  {round.questions.map((q) => (
                    <li key={q.id}>{q.question}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      ))}

      {/* Popup Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-window">
            <h3>Select Questions</h3>
            <div className="modal-body">
              {questionList.map((q) => (
                <label key={q.id} className="modal-question-item">
                  <input
                    type="checkbox"
                    checked={selectedQuestions.includes(q.id)}
                    onChange={() => toggleQuestionSelect(q.id)}
                  />
                  {q.question} <span className="category">({q.category})</span>
                </label>
              ))}
            </div>

            <div className="modal-actions">
              <Button
                className="primary-btn"
                onClick={addSelectedQuestions}
                children="Add Selected"
              />

              <Button
                className="secondary-btn"
                onClick={() => setShowModal(false)}
                children="Cancel"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddQuizRound;
