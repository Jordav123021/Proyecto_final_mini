import { useState, useEffect, useCallback } from 'react';

const tiempo_segundos = 2 * 60; // 2 minutos

export const useTemporizador = (onComplete?: () => void) => {
  const [secondsLeft, setSecondsLeft] = useState(tiempo_segundos);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          if (onComplete) onComplete();
          return tiempo_segundos;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, onComplete]);

  const toggleTimer = () => setIsRunning((prev) => !prev);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setSecondsLeft(tiempo_segundos);
  }, []);

  // Formateo MM:SS
  const minutes = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
  const seconds = (secondsLeft % 60).toString().padStart(2, '0');

  return {
    formattedTime: `${minutes}:${seconds}`,
    isRunning,
    toggleTimer,
    resetTimer,
  };
};