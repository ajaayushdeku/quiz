import { useState, useEffect } from "react";

export function useQuestionManager(initialQuestion = []) {
  const [questions, setQuestions] = useState(initialQuestion);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useEffect(() => {
    setQuestions(initialQuestion); // update questions when initialQuestion changes
    setCurrentQuestionIndex(0); // reset index when new questions arrive
  }, [initialQuestion]);

  const currentQuestion = questions[currentQuestionIndex] || null;
  const isLastQuestion = currentQuestionIndex >= questions.length - 1;

  const nextQuestion = () => {
    if (!isLastQuestion) setCurrentQuestionIndex((prev) => prev + 1);
  };

  const resetQuestion = () => setCurrentQuestionIndex(0);

  const addQuestions = (newQuestions) =>
    setQuestions((prev) => [...prev, ...newQuestions]);

  return {
    questions,
    currentQuestionIndex,
    currentQuestion,
    isLastQuestion,
    nextQuestion,
    resetQuestion,
    addQuestions,
  };
}
