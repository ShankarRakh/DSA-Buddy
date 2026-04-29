'use client';
import { useState, useEffect, useCallback } from 'react';
import ProblemCard from '@/components/ProblemCard';
import StatsOverview from '@/components/StatsOverview';
import Toast from '@/components/Toast';
import { selectRandomProblem, getStats } from '@/lib/algorithm';
import {
  setProblemState,
  addToHistory,
  updateStreak,
  getStreak,
  getCurrentProblem,
  setCurrentProblem,
} from '@/lib/storage';

export default function HomePage() {
  const [currentProblem, setCurrentProblemState] = useState(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [stats, setStats] = useState(null);
  const [streak, setStreakState] = useState({ current: 0, longest: 0, lastPracticeDate: null, practiceDates: [] });
  const [toasts, setToasts] = useState([]);
  const [hasMounted, setHasMounted] = useState(false);

  // Load persisted state on mount
  useEffect(() => {
    setHasMounted(true);
    const saved = getCurrentProblem();
    if (saved) {
      setCurrentProblemState(saved);
      setHasStarted(true);
    }
    setStats(getStats());
    setStreakState(getStreak());
  }, []);

  const addToast = useCallback((message, type) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const handleGetProblem = () => {
    const problem = selectRandomProblem();
    setCurrentProblemState(problem);
    setCurrentProblem(problem);
    setHasStarted(true);

    if (problem) {
      addToast(`Selected: ${problem.name}`, 'info');
    }
  };

  const handleAction = (problem, action, timeSpent, note) => {
    // Update problem state
    setProblemState(problem.id, action);

    // Log to history
    const actionLabels = {
      completed: 'Solved',
      retry: 'Retry Later',
      never_again: 'Too Easy',
    };
    addToHistory(problem, action, timeSpent, note);

    // Update streak
    const newStreak = updateStreak();
    setStreakState(newStreak);

    // Show toast
    const toastTypes = { completed: 'success', retry: 'warning', never_again: 'info' };
    addToast(`${actionLabels[action]}: ${problem.name}`, toastTypes[action]);

    // Auto-select next problem
    const next = selectRandomProblem();
    setCurrentProblemState(next);
    setCurrentProblem(next);

    // Refresh stats
    setStats(getStats());
  };

  const handleSkip = () => {
    const next = selectRandomProblem();
    setCurrentProblemState(next);
    setCurrentProblem(next);
    addToast('Skipped — new problem selected', 'info');
  };

  if (!hasMounted) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">⏳</div>
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <div className="hero">
        <h1>DSA Buddy</h1>
        <p>Smart random problem selector from Striver&apos;s A2Z Sheet. Practice with weighted selection — Medium first, then Hard, then Easy.</p>
      </div>

      {/* Stats Overview */}
      {stats && <StatsOverview stats={stats} streak={streak} />}

      {/* Action Button */}
      {(!hasStarted || !currentProblem) && (
        <div className="action-section">
          <button className="btn-primary" onClick={handleGetProblem}>
            🎲 Get Random Problem
          </button>
        </div>
      )}

      {/* Problem Card */}
      {hasStarted && (
        <>
          <ProblemCard
            problem={currentProblem}
            onAction={handleAction}
            onSkip={handleSkip}
          />
          {currentProblem && (
            <div className="action-section">
              <button className="btn-secondary" onClick={handleGetProblem}>
                🔀 Get Different Problem
              </button>
            </div>
          )}
        </>
      )}

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </>
  );
}
