import React from "react";
import "../../styles/Quiz.css";

const QuestionCard = ({ mediaType, mediaUrl, displayedText, category }) => {
  return (
    <section className="quiz-questions">
      <div className="questions-container">
        <div className="qn">
          {/* Category */}
          {category && <div className="quiz-category">{category}</div>}

          {displayedText}

          {/* Media display */}
          {mediaType === "image" && mediaUrl && (
            <img
              src={mediaUrl}
              alt="Question Media"
              className="quiz-image"
              onError={(e) => (e.target.style.display = "none")}
              style={{ marginTop: "2rem" }}
            />
          )}

          {mediaType === "video" && mediaUrl && (
            <video
              src={mediaUrl}
              controls
              className="quiz-video"
              onError={(e) => (e.target.style.display = "none")}
              style={{ marginTop: "2rem" }}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default QuestionCard;
