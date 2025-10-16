import React, { useState } from "react";
import "../../styles/Dashboard.css";
import styled from "styled-components";

const ManageQuestions = () => {
  const [questionType, setQuestionType] = useState("mcq");
  const [editActive, setEditActive] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const categories = [
    "Physics",
    "Maths",
    "Chemistry",
    "Biology",
    "Zoology",
    "Botany",
  ];

  const rounds = ["General", "Subjective", "Estimation", "RapidFire", "Buzzer"];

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
      question:
        "Which gas is produced when hydrochloric acid reacts with zinc?",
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

  const handleEdit = (id) => {
    const questionToEdit = quizData.find((q) => q.id === id);
    setSelectedQuestion({ ...questionToEdit });
    setEditActive(true);
  };

  return (
    <Wrapper>
      <section className="question-table-container">
        <h2 className="data-card">Manage Questions</h2>

        {/* Question Type Selector */}
        <div style={{ marginBottom: "1rem" }}>
          <select
            value={questionType}
            onChange={(e) => setQuestionType(e.target.value)}
            className="form-select"
          >
            <option value="mcq">Multiple Choice</option>
            <option value="simple">Simple</option>
          </select>
        </div>

        {/* Table Section */}
        <div className="table-wrapper">
          <div className="table-headings">
            <div className="heading-index">#</div>
            <div className="heading-name" style={{ flex: 2 }}>
              Question
            </div>
            {questionType === "mcq" ? (
              <>
                <div className="heading-name" style={{ flex: 1 }}>
                  Options
                </div>
                <div className="heading-name" style={{ flex: 1 }}>
                  Correct Options
                </div>
              </>
            ) : (
              <div className="heading-name" style={{ flex: 1 }}>
                Correct Answer
              </div>
            )}
            <div className="heading-name">Category</div>
            <div className="heading-name">Round</div>
            <div className="heading-points">Points</div>
            <div className="heading-name">Action</div>
          </div>

          {quizData.map((q, index) => (
            <div className="table-row" key={q.id}>
              <div className="row-index">{index + 1}</div>
              <div className="row-name" style={{ flex: 2 }}>
                {q.question}
              </div>
              {questionType === "mcq" ? (
                <>
                  <div className="row-name" style={{ flex: 1 }}>
                    {q.options.map((opt) => (
                      <div key={opt.id}>
                        <b>{opt.id.toUpperCase()}</b> : {opt.text}
                      </div>
                    ))}
                  </div>
                  <div className="row-name" style={{ flex: 1 }}>
                    <b>
                      {q.options
                        .find((opt) => opt.id === q.correctOptionId)
                        ?.id.toUpperCase()}
                    </b>
                    :{" "}
                    {
                      q.options.find((opt) => opt.id === q.correctOptionId)
                        ?.text
                    }
                  </div>
                </>
              ) : (
                <div className="row-name" style={{ flex: 1 }}>
                  {q.options.find((opt) => opt.id === q.correctOptionId)?.text}
                </div>
              )}

              <div className="row-name">{q.category}</div>
              <div className="row-name">{q.round}</div>
              <div className="row-points">{q.points}</div>
              <div className="row-name">
                <button
                  className="secondary-btn"
                  onClick={() => handleEdit(q.id)}
                >
                  Edit
                </button>
                <button
                  className="secondary-btn"
                  style={{
                    marginLeft: "5px",
                    background: "#ff4d4f",
                    color: "#fff",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Edit Question Section */}
        {editActive && selectedQuestion && (
          <div className="question-edit-card">
            <h3>Edit Question</h3>
            <div className="question-form">
              <label>
                Question:
                <input
                  type="text"
                  className="form-input"
                  value={selectedQuestion.question || ""}
                  onChange={(e) =>
                    setSelectedQuestion({
                      ...selectedQuestion,
                      question: e.target.value,
                    })
                  }
                />
              </label>

              {questionType === "mcq" ? (
                <>
                  <div
                    style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
                  >
                    {selectedQuestion.options.map((opt, idx) => (
                      <label style={{ flex: 1 }} key={opt.id}>
                        Option {opt.id.toUpperCase()} :
                        <input
                          className="form-input"
                          value={opt.text}
                          onChange={(e) => {
                            const updatedOptions = [
                              ...selectedQuestion.options,
                            ];
                            updatedOptions[idx] = {
                              ...updatedOptions[idx],
                              text: e.target.value,
                            };
                            setSelectedQuestion({
                              ...selectedQuestion,
                              options: updatedOptions,
                            });
                          }}
                        />
                      </label>
                    ))}
                  </div>

                  <label>
                    Correct Option:
                    <select
                      className="form-select"
                      value={selectedQuestion.correctOptionId}
                      onChange={(e) =>
                        setSelectedQuestion({
                          ...selectedQuestion,
                          correctOptionId: e.target.value,
                        })
                      }
                    >
                      {selectedQuestion.options.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.id.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              ) : (
                <label>
                  Correct Answer:
                  <input
                    className="form-input"
                    value={
                      selectedQuestion.options.find(
                        (opt) => opt.id === selectedQuestion.correctOptionId
                      )?.text || ""
                    }
                    onChange={(e) => {
                      const updatedOptions = selectedQuestion.options.map(
                        (opt) =>
                          opt.id === selectedQuestion.correctOptionId
                            ? { ...opt, text: e.target.value }
                            : opt
                      );
                      setSelectedQuestion({
                        ...selectedQuestion,
                        options: updatedOptions,
                      });
                    }}
                  />
                </label>
              )}

              <label>
                Points:
                <input
                  type="number"
                  className="form-input"
                  value={selectedQuestion.points || ""}
                  onChange={(e) =>
                    setSelectedQuestion({
                      ...selectedQuestion,
                      points: Number(e.target.value),
                    })
                  }
                />
              </label>

              <label>
                Category:
                <select
                  className="form-select"
                  value={selectedQuestion.category || ""}
                  onChange={(e) =>
                    setSelectedQuestion({
                      ...selectedQuestion,
                      category: e.target.value,
                    })
                  }
                >
                  {categories.map((cat, idx) => (
                    <option key={idx} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>

              {/* <label>
                Round:
                <select
                  className="form-select"
                  value={selectedQuestion.round || ""}
                  onChange={(e) =>
                    setSelectedQuestion({
                      ...selectedQuestion,
                      round: e.target.value,
                    })
                  }
                >
                  {rounds.map((rou, idx) => (
                    <option key={idx} value={rou}>
                      {rou}
                    </option>
                  ))}
                </select>
              </label> */}

              <label>
                Enter Media URL (optional):
                <input
                  type="text"
                  placeholder="Media URL (optional)"
                  className="form-input"
                  value={selectedQuestion.mediaUrl || ""}
                  onChange={(e) =>
                    setSelectedQuestion({
                      ...selectedQuestion,
                      mediaUrl: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Select Media Type:
                <select
                  className="form-select"
                  value={selectedQuestion.mediaType || "image"}
                  onChange={(e) =>
                    setSelectedQuestion({
                      ...selectedQuestion,
                      mediaType: e.target.value,
                    })
                  }
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </label>

              <label>
                Upload Media File (optional):
                <input
                  type="file"
                  className="form-input"
                  onChange={(e) =>
                    setSelectedQuestion({
                      ...selectedQuestion,
                      mediaFile: e.target.files[0],
                    })
                  }
                />
              </label>

              <button className="primary-btn" style={{ marginTop: "1rem" }}>
                Update / Edit
              </button>
            </div>
          </div>
        )}
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.section(`
 /* Question Edit Card */
.question-edit-card {
  margin-top: 2rem;
  padding: 1.5rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #fff;
}

/* Question Form */
.question-edit-card .question-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Form labels */
.question-edit-card .question-form label {
  display: flex;
  flex-direction: column;
  font-weight: 500;
}

/* Inputs and selects */
.question-edit-card .question-form input,
.question-edit-card .question-form select {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-top: 0.25rem;
  width: 100%;
  box-sizing: border-box;
}

/* MCQ Options Wrapper */
.question-edit-card .mcq-options-wrapper {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Each MCQ Option */
.question-edit-card .mcq-option-label {
  flex: 1;

}

/* Update button */
.question-edit-card .primary-btn {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background-color: #1890ff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.question-edit-card .primary-btn:hover {
  background-color: #1070d0;
}

  `);

export default ManageQuestions;
