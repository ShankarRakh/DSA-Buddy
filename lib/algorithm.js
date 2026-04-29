// Weighted random problem selection algorithm for DSA Buddy

import problems from '@/data/problems';
import { getProblemStates, getExcludedTopics } from '@/lib/storage';

// Weight distribution: Medium 60%, Hard 25%, Easy 15%
const DIFFICULTY_WEIGHTS = {
  Medium: 60,
  Hard: 25,
  Easy: 15,
};

// Retry problems get a 1.5x boost in selection probability
const RETRY_BOOST = 1.5;

/**
 * Get all problems filtered by excluded topics and active states
 */
export function getAvailableProblems() {
  const states = getProblemStates();
  const excluded = getExcludedTopics();

  return problems.filter(p => {
    // Skip excluded topics
    if (excluded.includes(p.topic)) return false;

    const state = states[p.id] || 'available';
    // Only include available and retry problems
    return state === 'available' || state === 'retry';
  });
}

/**
 * Get problems grouped by difficulty
 */
export function getAvailableByDifficulty() {
  const available = getAvailableProblems();
  const states = getProblemStates();

  return {
    Easy: available.filter(p => p.difficulty === 'Easy'),
    Medium: available.filter(p => p.difficulty === 'Medium'),
    Hard: available.filter(p => p.difficulty === 'Hard'),
    // Track retry problems separately for boost
    retryIds: new Set(
      available.filter(p => (states[p.id] || 'available') === 'retry').map(p => p.id)
    ),
  };
}

/**
 * Select a random problem using weighted algorithm
 * 
 * Algorithm:
 * 1. Group available problems by difficulty
 * 2. Roll a weighted random to pick difficulty bucket
 * 3. If chosen bucket is empty, fallback to next available
 * 4. Within the bucket, retry problems get 1.5x selection chance
 * 5. Pick one randomly from the bucket
 */
export function selectRandomProblem() {
  const { Easy, Medium, Hard, retryIds } = getAvailableByDifficulty();

  // Check if any problems are available
  const total = Easy.length + Medium.length + Hard.length;
  if (total === 0) return null;

  // Build available buckets with their weights
  const buckets = [];
  if (Medium.length > 0) buckets.push({ difficulty: 'Medium', problems: Medium, weight: DIFFICULTY_WEIGHTS.Medium });
  if (Hard.length > 0) buckets.push({ difficulty: 'Hard', problems: Hard, weight: DIFFICULTY_WEIGHTS.Hard });
  if (Easy.length > 0) buckets.push({ difficulty: 'Easy', problems: Easy, weight: DIFFICULTY_WEIGHTS.Easy });

  if (buckets.length === 0) return null;

  // Normalize weights
  const totalWeight = buckets.reduce((sum, b) => sum + b.weight, 0);
  const roll = Math.random() * totalWeight;

  let cumulative = 0;
  let selectedBucket = buckets[0];
  for (const bucket of buckets) {
    cumulative += bucket.weight;
    if (roll <= cumulative) {
      selectedBucket = bucket;
      break;
    }
  }

  // Within the selected bucket, apply retry boost
  const weightedProblems = selectedBucket.problems.map(p => ({
    problem: p,
    weight: retryIds.has(p.id) ? RETRY_BOOST : 1,
  }));

  const bucketTotalWeight = weightedProblems.reduce((sum, wp) => sum + wp.weight, 0);
  const innerRoll = Math.random() * bucketTotalWeight;

  let innerCumulative = 0;
  for (const wp of weightedProblems) {
    innerCumulative += wp.weight;
    if (innerRoll <= innerCumulative) {
      return wp.problem;
    }
  }

  // Fallback
  return selectedBucket.problems[Math.floor(Math.random() * selectedBucket.problems.length)];
}

/**
 * Get statistics about problem progress
 */
export function getStats() {
  const states = getProblemStates();
  const excluded = getExcludedTopics();

  const activeProblems = problems.filter(p => !excluded.includes(p.topic));
  const total = activeProblems.length;

  let completed = 0;
  let neverAgain = 0;
  let retry = 0;
  let available = 0;

  const topicStats = {};

  activeProblems.forEach(p => {
    const state = states[p.id] || 'available';

    // Topic-level stats
    if (!topicStats[p.topic]) {
      topicStats[p.topic] = { total: 0, completed: 0, neverAgain: 0, retry: 0, available: 0 };
    }
    topicStats[p.topic].total++;

    switch (state) {
      case 'completed':
        completed++;
        topicStats[p.topic].completed++;
        break;
      case 'never_again':
        neverAgain++;
        topicStats[p.topic].neverAgain++;
        break;
      case 'retry':
        retry++;
        topicStats[p.topic].retry++;
        break;
      default:
        available++;
        topicStats[p.topic].available++;
    }
  });

  const difficultyStats = { Easy: { total: 0, done: 0 }, Medium: { total: 0, done: 0 }, Hard: { total: 0, done: 0 } };
  activeProblems.forEach(p => {
    const state = states[p.id] || 'available';
    if (difficultyStats[p.difficulty]) {
      difficultyStats[p.difficulty].total++;
      if (state === 'completed' || state === 'never_again') {
        difficultyStats[p.difficulty].done++;
      }
    }
  });

  return {
    total,
    completed,
    neverAgain,
    retry,
    available,
    mastered: completed + neverAgain,
    topicStats,
    difficultyStats,
    progressPercent: total > 0 ? Math.round(((completed + neverAgain) / total) * 100) : 0,
  };
}

/**
 * Get all unique topics from the problem set
 */
export function getAllTopics() {
  const topicSet = new Set(problems.map(p => p.topic));
  return Array.from(topicSet);
}

/**
 * Get problems for a specific topic
 */
export function getProblemsByTopic(topic) {
  const states = getProblemStates();
  return problems
    .filter(p => p.topic === topic)
    .map(p => ({
      ...p,
      state: states[p.id] || 'available',
    }));
}

/**
 * Get all problems with their states (for the browse page)
 */
export function getAllProblemsWithStates() {
  const states = getProblemStates();
  const excluded = getExcludedTopics();

  return problems.map(p => ({
    ...p,
    state: states[p.id] || 'available',
    isExcluded: excluded.includes(p.topic),
  }));
}
