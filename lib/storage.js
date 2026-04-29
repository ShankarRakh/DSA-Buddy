// localStorage helper utilities for DSA Buddy

const STORAGE_KEYS = {
  PROBLEM_STATES: 'dsa-buddy-problem-states',
  HISTORY: 'dsa-buddy-history',
  STREAK: 'dsa-buddy-streak',
  NOTES: 'dsa-buddy-notes',
  EXCLUDED_TOPICS: 'dsa-buddy-excluded-topics',
  TIMER_DATA: 'dsa-buddy-timer',
  CURRENT_PROBLEM: 'dsa-buddy-current',
};

// Default excluded topics (user hasn't prepared these)
const DEFAULT_EXCLUDED = ['Graphs', 'Dynamic Programming', 'Tries', 'Heaps'];

function getItem(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setItem(key, value) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('localStorage write failed:', e);
  }
}

// ═══════════════════════════════════════════════════
// Problem States
// States: "available" | "completed" | "never_again" | "retry"
// ═══════════════════════════════════════════════════

export function getProblemStates() {
  return getItem(STORAGE_KEYS.PROBLEM_STATES, {});
}

export function getProblemState(problemId) {
  const states = getProblemStates();
  return states[problemId] || 'available';
}

export function setProblemState(problemId, state) {
  const states = getProblemStates();
  states[problemId] = state;
  setItem(STORAGE_KEYS.PROBLEM_STATES, states);
}

export function resetAllStates() {
  setItem(STORAGE_KEYS.PROBLEM_STATES, {});
}

// ═══════════════════════════════════════════════════
// History
// ═══════════════════════════════════════════════════

export function getHistory() {
  return getItem(STORAGE_KEYS.HISTORY, []);
}

export function addToHistory(problem, action, timeSpent = 0, note = '') {
  const history = getHistory();
  history.unshift({
    problemId: problem.id,
    problemName: problem.name,
    topic: problem.topic,
    difficulty: problem.difficulty,
    action,
    timeSpent,
    note,
    timestamp: new Date().toISOString(),
  });
  // Keep max 500 entries
  if (history.length > 500) history.length = 500;
  setItem(STORAGE_KEYS.HISTORY, history);
}

// ═══════════════════════════════════════════════════
// Streak
// ═══════════════════════════════════════════════════

export function getStreak() {
  return getItem(STORAGE_KEYS.STREAK, {
    current: 0,
    longest: 0,
    lastPracticeDate: null,
    practiceDates: [],
  });
}

export function updateStreak() {
  const streak = getStreak();
  const today = new Date().toISOString().split('T')[0];

  if (streak.lastPracticeDate === today) return streak;

  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (streak.lastPracticeDate === yesterday) {
    streak.current += 1;
  } else {
    streak.current = 1;
  }

  streak.longest = Math.max(streak.longest, streak.current);
  streak.lastPracticeDate = today;

  if (!streak.practiceDates.includes(today)) {
    streak.practiceDates.push(today);
    // Keep last 365 days
    if (streak.practiceDates.length > 365) {
      streak.practiceDates = streak.practiceDates.slice(-365);
    }
  }

  setItem(STORAGE_KEYS.STREAK, streak);
  return streak;
}

// ═══════════════════════════════════════════════════
// Notes
// ═══════════════════════════════════════════════════

export function getNotes() {
  return getItem(STORAGE_KEYS.NOTES, {});
}

export function getNote(problemId) {
  const notes = getNotes();
  return notes[problemId] || '';
}

export function saveNote(problemId, note) {
  const notes = getNotes();
  notes[problemId] = note;
  setItem(STORAGE_KEYS.NOTES, notes);
}

// ═══════════════════════════════════════════════════
// Excluded Topics
// ═══════════════════════════════════════════════════

export function getExcludedTopics() {
  return getItem(STORAGE_KEYS.EXCLUDED_TOPICS, DEFAULT_EXCLUDED);
}

export function setExcludedTopics(topics) {
  setItem(STORAGE_KEYS.EXCLUDED_TOPICS, topics);
}

// ═══════════════════════════════════════════════════
// Current Problem & Timer
// ═══════════════════════════════════════════════════

export function getCurrentProblem() {
  return getItem(STORAGE_KEYS.CURRENT_PROBLEM, null);
}

export function setCurrentProblem(problem) {
  setItem(STORAGE_KEYS.CURRENT_PROBLEM, problem);
}

export function getTimerData() {
  return getItem(STORAGE_KEYS.TIMER_DATA, { startTime: null, elapsed: 0 });
}

export function setTimerData(data) {
  setItem(STORAGE_KEYS.TIMER_DATA, data);
}

// ═══════════════════════════════════════════════════
// Export / Import
// ═══════════════════════════════════════════════════

export function exportAllData() {
  const data = {};
  Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
    data[key] = getItem(storageKey, null);
  });
  return data;
}

export function importAllData(data) {
  Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
    if (data[key] !== undefined) {
      setItem(storageKey, data[key]);
    }
  });
}

export function clearAllData() {
  Object.values(STORAGE_KEYS).forEach(key => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key);
    }
  });
}
