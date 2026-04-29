'use client';
import { useState, useCallback, useRef } from 'react';
import Timer from './Timer';
import { saveNote, getNote } from '@/lib/storage';

export default function ProblemCard({ problem, onAction, onSkip }) {
  const [note, setNote] = useState(problem ? getNote(problem.id) : '');
  const elapsedRef = useRef(0);

  const handleTimeUpdate = useCallback((elapsed) => {
    elapsedRef.current = elapsed;
  }, []);

  const handleAction = (action) => {
    if (note.trim()) {
      saveNote(problem.id, note.trim());
    }
    onAction(problem, action, elapsedRef.current, note.trim());
  };

  const handleNoteChange = (e) => {
    const val = e.target.value;
    setNote(val);
    saveNote(problem.id, val);
  };

  if (!problem) {
    return (
      <div className="problem-card-wrapper">
        <div className="celebration">
          <div className="celebration-icon">🎉</div>
          <h2>All Problems Completed!</h2>
          <p>
            Amazing work! You&apos;ve gone through all available problems. Reset your progress or
            adjust topic filters to keep practicing.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="problem-card-wrapper">
      <div className="problem-card" key={problem.id}>
        {/* Timer */}
        <Timer onTimeUpdate={handleTimeUpdate} />

        {/* Header */}
        <div className="problem-card-header">
          <span className="problem-card-topic">{problem.topic}</span>
          <span className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}>
            {problem.difficulty}
          </span>
        </div>

        {/* Name */}
        <h2 className="problem-card-name">{problem.name}</h2>
        <p className="problem-card-subtopic">{problem.subtopic}</p>

        {/* Links */}
        <div className="problem-card-links">
          {problem.leetcode && (
            <a
              href={problem.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="problem-link leetcode"
            >
              🔗 LeetCode
            </a>
          )}
          {problem.gfg && (
            <a
              href={problem.gfg}
              target="_blank"
              rel="noopener noreferrer"
              className="problem-link gfg"
            >
              🔗 GeeksForGeeks
            </a>
          )}
          {!problem.leetcode && !problem.gfg && (
            <span className="problem-link" style={{ opacity: 0.4, cursor: 'default' }}>
              No link available
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="problem-card-actions">
          <button className="problem-action-btn completed" onClick={() => handleAction('completed')}>
            ✅ Solved
          </button>
          <button className="problem-action-btn retry" onClick={() => handleAction('retry')}>
            🔄 Retry Later
          </button>
          <button className="problem-action-btn never" onClick={() => handleAction('never_again')}>
            🚫 Too Easy
          </button>
          <button className="problem-action-btn skip-btn" onClick={onSkip}>
            ⏭ Skip
          </button>
        </div>

        {/* Notes */}
        <div className="notes-section">
          <div className="notes-label">📝 Quick Notes</div>
          <textarea
            className="notes-textarea"
            placeholder="Jot down your approach, key insight, or what you learned..."
            value={note}
            onChange={handleNoteChange}
          />
        </div>
      </div>
    </div>
  );
}
