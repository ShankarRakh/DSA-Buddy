'use client';
import { useState, useEffect } from 'react';
import { getHistory } from '@/lib/storage';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    setHistory(getHistory());
  }, []);

  const formatDate = (iso) => {
    const d = new Date(iso);
    const now = new Date();
    const diff = now - d;
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const formatTime = (seconds) => {
    if (!seconds) return '—';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    if (m === 0) return `${s}s`;
    return `${m}m ${s}s`;
  };

  const actionIcons = {
    completed: '✅',
    retry: '🔄',
    never_again: '🚫',
  };

  const actionLabels = {
    completed: 'Solved',
    retry: 'Retry Later',
    never_again: 'Too Easy',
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
      <div className="history-header">
        <h1>📜 Practice History</h1>
        <p>Your DSA practice journey — {history.length} sessions logged</p>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <h3>No History Yet</h3>
          <p>Start practicing to see your history here. Every problem you attempt will be logged.</p>
        </div>
      ) : (
        <div className="history-list">
          {history.map((item, idx) => (
            <div key={idx} className="history-item">
              <div className={`history-action-icon ${item.action}`}>
                {actionIcons[item.action]}
              </div>
              <div>
                <div className="history-item-name">{item.problemName}</div>
                <div className="history-item-meta">
                  {item.topic} • {actionLabels[item.action]}
                  {item.note && (
                    <span style={{ color: 'var(--text-accent)', marginLeft: 8 }}>
                      📝 has note
                    </span>
                  )}
                </div>
              </div>
              <div className="history-item-time">{formatTime(item.timeSpent)}</div>
              <div className="history-item-date">{formatDate(item.timestamp)}</div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
