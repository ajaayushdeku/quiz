import React, { useEffect, useState } from "react";
import "../../styles/Quiz.css";
import Button from "../common/Button";

const AddQuizQuestion = () => {
  const [text, setText] = useState("");
  const [questionType, setQuestionType] = useState("MCQ"); // new state
  const [options, setOptions] = useState({ a: "", b: "", c: "", d: "" });
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [points, setPoints] = useState(0);
  const [category, setCategory] = useState("");
  const [round, setRound] = useState("");
  const [mediaType, setMediaType] = useState("image");
  const [mediaURL, setMediaURL] = useState("");

  const categories = [
    "Physics",
    "Maths",
    "Chemistry",
    "Biology",
    "Zoology",
    "Botany",
  ];

  const handleOptionChange = (e) => {
    setOptions({ ...options, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      text,
      options: Object.values(options),
      correctAnswer,
      points: Number(points),
      category,
      round,
      media: mediaURL ? { type: mediaType, url: mediaURL } : null,
      adminId: "YOUR_ADMIN_ID_HERE",
    };

    try {
      const res = await fetch("http://localhost:4000/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      console.log("Question saved:", data);
      alert("Question added successfully!");

      // Reset form
      setText("");
      setOptions({ a: "", b: "", c: "", d: "" });
      setCorrectAnswer("");
      setPoints(0);
      setCategory("");
      setRound("");
      setMediaType("image");
      setMediaURL("");
    } catch (err) {
      console.error("Error adding question:", err);
      alert("Failed to add question");
    }
  };

  return (
    <section className="create-quiz-round">
      <h2>Add MCQ Question</h2>
      <div className="round-details section-box">
        <form onSubmit={handleSubmit} className="quiz-form">
          {/* Question Type */}
          <label>
            Question Type:
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
              required
            >
              <option value="MCQ">MCQ</option>
              <option value="Simple">Simple Answer</option>
            </select>
          </label>

          <label>
            Question:
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
              rows={3}
            />
          </label>

          {/* MCQ Options (only if questionType is MCQ) */}
          {questionType === "MCQ" &&
            ["a", "b", "c", "d"].map((opt) => (
              <label key={opt}>
                Option {opt.toUpperCase()}:
                <input
                  type="text"
                  name={opt}
                  value={options[opt]}
                  onChange={handleOptionChange}
                  required
                />
              </label>
            ))}

          {/* Correct Answer */}
          <label>
            Correct Answer:
            {questionType === "MCQ" ? (
              <select
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(e.target.value)}
                required
              >
                <option value="">Select Correct Option</option>
                {Object.entries(options).map(([key, val]) => (
                  <option key={key} value={val}>
                    {val || `Option ${key.toUpperCase()}`}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(e.target.value)}
                required
              />
            )}
          </label>

          <label>
            Points:
            <input
              type="number"
              placeholder="Points"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              required
            />
          </label>

          <label>
            Category:
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label>
            Media URL (optional):
            <input
              type="text"
              value={mediaURL}
              onChange={(e) => setMediaURL(e.target.value)}
            />
          </label>

          <label>
            Media Type:
            <select
              value={mediaType}
              onChange={(e) => setMediaType(e.target.value)}
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
              <option value="file">File</option>
            </select>
          </label>

          <Button type="submit" className="primary-btn">
            Save Question
          </Button>
        </form>
      </div>
    </section>
  );
};

export default AddQuizQuestion;
