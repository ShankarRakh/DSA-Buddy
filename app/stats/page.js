'use client';
import { useState, useEffect } from 'react';
import { getStats } from '@/lib/algorithm';
import { getStreak, exportAllData, importAllData, clearAllData } from '@/lib/storage';

export default function StatsPage() {
  const [stats, setStats] = useState(null);
  const [streak, setStreak] = useState({ current: 0, longest: 0, lastPracticeDate: null, practiceDates: [] });
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    setStats(getStats());
    setStreak(getStreak());
  }, []);

  const handleExport = () => {
    const data = exportAllData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa-buddy-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target.result);
          importAllData(data);
          setStats(getStats());
          setStreak(getStreak());
          alert('Data imported successfully!');
        } catch {
          alert('Invalid backup file');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleReset = () => {
    if (confirm('⚠️ This will reset ALL your progress. Are you sure?')) {
      if (confirm('This cannot be undone. Export your data first if you want a backup. Proceed?')) {
        clearAllData();
        setStats(getStats());
        setStreak(getStreak());
        alert('All data has been reset.');
      }
    }
  };

  // Generate last 90 days for heatmap
  const getLast90Days = () => {
    const days = [];
    const today = new Date();
    for (let i = 89; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };

  if (!hasMounted || !stats) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">⏳</div>
        <h3>Loading...</h3>
      </div>
    );
  }

  const days = getLast90Days();
  const practiceSet = new Set(streak.practiceDates || []);

  return (
    <>
      <div className="stats-header">
        <h1>📊 Statistics</h1>
      </div>

      {/* Streak Heatmap */}
      <div className="streak-section">
        <h2>🔥 Practice Streak — {streak.current} day{streak.current !== 1 ? 's' : ''}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 16 }}>
          Last 90 days • Longest streak: {streak.longest} days
        </p>
        <div className="streak-grid">
          {days.map(day => (
            <div
              key={day}
              className={`streak-cell ${practiceSet.has(day) ? 'active' : ''}`}
              title={day}
            />
          ))}
        </div>
      </div>

      {/* Difficulty Distribution */}
      <div className="diff-distribution">
        <h2>Difficulty Breakdown</h2>
        {['Easy', 'Medium', 'Hard'].map(diff => {
          const d = stats.difficultyStats[diff];
          const pct = d.total > 0 ? (d.done / d.total) * 100 : 0;
          return (
            <div key={diff} className="diff-bar-row">
              <div className="diff-bar-label" style={{
                color: diff === 'Easy' ? 'var(--color-easy)' : diff === 'Medium' ? 'var(--color-medium)' : 'var(--color-hard)'
              }}>
                {diff}
              </div>
              <div className="diff-bar-track">
                <div className={`diff-bar-fill ${diff.toLowerCase()}`} style={{ width: `${pct}%` }} />
              </div>
              <div className="diff-bar-count">{d.done}/{d.total}</div>
            </div>
          );
        })}
      </div>

      {/* Topic-wise Stats */}
      <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 16 }}>Topic Progress</h2>
      <div className="stats-grid">
        {Object.entries(stats.topicStats).map(([topic, ts]) => {
          const pct = ts.total > 0 ? Math.round(((ts.completed + ts.neverAgain) / ts.total) * 100) : 0;
          const circumference = 2 * Math.PI * 27;
          const offset = circumference - (pct / 100) * circumference;

          return (
            <div key={topic} className="stats-topic-card">
              <div className="stats-topic-name">{topic}</div>
              <div className="progress-ring-wrapper">
                <div className="progress-ring">
                  <svg width="64" height="64" viewBox="0 0 64 64">
                    <defs>
                      <linearGradient id={`grad-${topic.replace(/\s/g, '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#a78bfa" />
                      </linearGradient>
                    </defs>
                    <circle className="progress-ring-bg" cx="32" cy="32" r="27" />
                    <circle
                      className="progress-ring-fill"
                      cx="32" cy="32" r="27"
                      stroke={`url(#grad-${topic.replace(/\s/g, '')})`}
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                    />
                  </svg>
                  <div className="progress-ring-text">{pct}%</div>
                </div>
                <div className="stats-topic-details">
                  <div className="stats-detail-row">
                    <span className="stats-detail-label">Total</span>
                    <span className="stats-detail-value">{ts.total}</span>
                  </div>
                  <div className="stats-detail-row">
                    <span className="stats-detail-label" style={{ color: 'var(--color-completed)' }}>Solved</span>
                    <span className="stats-detail-value">{ts.completed}</span>
                  </div>
                  <div className="stats-detail-row">
                    <span className="stats-detail-label" style={{ color: 'var(--color-retry)' }}>Retry</span>
                    <span className="stats-detail-value">{ts.retry}</span>
                  </div>
                  <div className="stats-detail-row">
                    <span className="stats-detail-label" style={{ color: 'var(--color-never)' }}>Skipped</span>
                    <span className="stats-detail-value">{ts.neverAgain}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Data Management */}
      <div className="data-section">
        <h2>🛠️ Data Management</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 16 }}>
          Your data is stored locally in your browser. Export regularly to avoid data loss.
        </p>
        <div className="data-actions">
          <button className="btn-secondary" onClick={handleExport}>📥 Export Backup</button>
          <button className="btn-secondary" onClick={handleImport}>📤 Import Backup</button>
          <button className="btn-danger" onClick={handleReset}>🗑️ Reset All Data</button>
        </div>
      </div>
    </>
  );
}
