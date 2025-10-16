import { useEffect, useState, useRef } from "react";

export function useTimer(initialTime = 0, autoStart = false) {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(autoStart);
  const timerRef = useRef(null);

  // Start timer
  const startTimer = () => setIsRunning(true);

  // Pause timer
  const pauseTimer = () => setIsRunning(false);

  // Reset Timer
  const resetTimer = (newTime = initialTime) => {
    setIsRunning(false);
    setTimeRemaining(newTime);
  };

  // timer effect
  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => prev - 1); // timerRef.current stores the timerID so we can stop it later
      }, 1000);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  // Stop when time runs out
  useEffect(() => {
    if (timeRemaining <= 0 && isRunning) {
      setIsRunning(false);
      clearInterval(timerRef.current);
    }
  }, [timeRemaining, isRunning]);

  return {
    timeRemaining,
    setTimeRemaining,
    isRunning,
    setIsRunning,
    startTimer,
    pauseTimer,
    resetTimer,
  };
}
