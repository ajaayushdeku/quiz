import React, { useEffect, useState } from "react";

const Testing = () => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/questions");
        console.log("Response status:", res.status);
        const data = await res.json();
        console.log("Data received:", data);
        setQuestions(data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {questions.map((q) => (
        <div
          key={q._id}
          style={{
            marginBottom: "20px",
            padding: "10px",
            border: "1px solid #ccc",
          }}
        >
          <p>
            <strong>Question:</strong> {q.text}
            <br />
            <strong>Points:</strong> {q.points}
            <br />
            <strong>Category:</strong> {q.category}
          </p>
          {q.media?.url && (
            <div>
              {q.media.type === "image" && (
                <img src={q.media.url} alt="question media" width="200" />
              )}
              {q.media.type === "video" && (
                <video width="300" controls>
                  <source src={q.media.url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          )}
          <p>
            <strong>Options:</strong>
          </p>
          <ul>
            {q.options.map((opt, idx) => (
              <li key={idx}>{opt}</li>
            ))}
          </ul>
        </div>
      ))}
      <p>Testing Complete</p>
    </div>
  );
};

export default Testing;
