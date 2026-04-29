'use client';
import { useState, useEffect, useRef } from 'react';

export default function Timer({ onTimeUpdate }) {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const start = () => {
    if (running) return;
    setRunning(true);
    startRef.current = Date.now() - elapsed * 1000;
    intervalRef.current = setInterval(() => {
      const now = Date.now();
      setElapsed(Math.floor((now - startRef.current) / 1000));
    }, 1000);
  };

  const pause = () => {
    setRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const reset = () => {
    setRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setElapsed(0);
  };

  const resetForNewProblem = () => {
    reset();
  };

  // Expose elapsed through callback
  useEffect(() => {
    if (onTimeUpdate) onTimeUpdate(elapsed);
  }, [elapsed, onTimeUpdate]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="timer-section">
      <button
        className={`timer-btn ${running ? 'pause' : 'start'}`}
        onClick={running ? pause : start}
        title={running ? 'Pause' : 'Start'}
      >
        {running ? '⏸' : '▶'}
      </button>
      <div className="timer-display">{formatTime(elapsed)}</div>
      <button className="timer-btn reset" onClick={reset} title="Reset">
        ↺
      </button>
    </div>
  );
}
