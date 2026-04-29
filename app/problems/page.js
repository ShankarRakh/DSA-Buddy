'use client';
import { useState, useEffect, useMemo } from 'react';
import { getAllProblemsWithStates } from '@/lib/algorithm';
import { setProblemState } from '@/lib/storage';

export default function ProblemsPage() {
  const [problems, setProblems] = useState([]);
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    setProblems(getAllProblemsWithStates());
  }, []);

  const topics = useMemo(() => {
    const set = new Set(problems.map(p => p.topic));
    return ['All', ...Array.from(set)];
  }, [problems]);

  const filtered = useMemo(() => {
    return problems.filter(p => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (topicFilter !== 'All' && p.topic !== topicFilter) return false;
      if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;
      if (statusFilter !== 'All' && p.state !== statusFilter) return false;
      return true;
    });
  }, [problems, search, topicFilter, difficultyFilter, statusFilter]);

  const groupedByTopic = useMemo(() => {
    const groups = {};
    filtered.forEach(p => {
      if (!groups[p.topic]) groups[p.topic] = [];
      groups[p.topic].push(p);
    });
    return groups;
  }, [filtered]);

  const handleStateChange = (problemId, newState) => {
    setProblemState(problemId, newState);
    setProblems(getAllProblemsWithStates());
  };

  const stateLabels = {
    available: '○',
    completed: '✅',
    retry: '🔄',
    never_again: '🚫',
  };

  const nextState = {
    available: 'completed',
    completed: 'retry',
    retry: 'never_again',
    never_again: 'available',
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
      <div className="problems-page-header">
        <h1>📋 All Problems</h1>
        <input
          type="text"
          className="search-input"
          placeholder="Search problems..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filters */}
      <div className="filter-row">
        {topics.map(t => (
          <button
            key={t}
            className={`filter-btn ${topicFilter === t ? 'active' : ''}`}
            onClick={() => setTopicFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="filter-row">
        {['All', 'Easy', 'Medium', 'Hard'].map(d => (
          <button
            key={d}
            className={`filter-btn ${difficultyFilter === d ? 'active' : ''}`}
            onClick={() => setDifficultyFilter(d)}
          >
            {d}
          </button>
        ))}
        <span style={{ width: 16 }} />
        {['All', 'available', 'completed', 'retry', 'never_again'].map(s => (
          <button
            key={s}
            className={`filter-btn ${statusFilter === s ? 'active' : ''}`}
            onClick={() => setStatusFilter(s)}
          >
            {s === 'All' ? 'All Status' : s === 'never_again' ? 'Never Again' : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: 16 }}>
        Showing {filtered.length} problems — Click the status icon to cycle through states
      </p>

      {/* Problem List */}
      {Object.entries(groupedByTopic).map(([topic, topicProblems]) => {
        const doneCount = topicProblems.filter(p => p.state === 'completed' || p.state === 'never_again').length;
        const progress = topicProblems.length > 0 ? (doneCount / topicProblems.length) * 100 : 0;

        return (
          <div key={topic} className="topic-group">
            <div className="topic-group-header">
              <div className="topic-group-title">
                {topic}
                <span className="topic-group-count">{doneCount}/{topicProblems.length}</span>
              </div>
              <div className="topic-group-progress">
                <div className="topic-group-progress-bar" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="problems-list">
              {topicProblems.map(p => (
                <div key={p.id} className="problem-row">
                  <div>
                    <div className="problem-row-name">{p.name}</div>
                    <div className="problem-row-topic">{p.subtopic}</div>
                  </div>
                  <span className={`difficulty-badge ${p.difficulty.toLowerCase()}`}>
                    {p.difficulty}
                  </span>
                  <div className="problem-row-links">
                    {p.leetcode && (
                      <a href={p.leetcode} target="_blank" rel="noopener noreferrer" className="problem-row-link lc">
                        LC
                      </a>
                    )}
                    {p.gfg && (
                      <a href={p.gfg} target="_blank" rel="noopener noreferrer" className="problem-row-link gfg">
                        GFG
                      </a>
                    )}
                  </div>
                  <div className="problem-row-actions">
                    <button
                      className="problem-row-action"
                      onClick={() => handleStateChange(p.id, nextState[p.state])}
                      title={`Status: ${p.state} (click to change)`}
                      style={{ fontSize: '1.1rem' }}
                    >
                      {stateLabels[p.state]}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>No Problems Found</h3>
          <p>Try adjusting your filters or search query.</p>
        </div>
      )}
    </>
  );
}
