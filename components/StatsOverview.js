'use client';

export default function StatsOverview({ stats, streak }) {
  return (
    <div className="stats-row">
      <div className="stat-card streak">
        <div className="stat-card-label">🔥 Streak</div>
        <div className="stat-card-value">{streak.current}</div>
        <div className="stat-card-sub">longest: {streak.longest} days</div>
      </div>
      <div className="stat-card progress">
        <div className="stat-card-label">📈 Progress</div>
        <div className="stat-card-value">{stats.progressPercent}%</div>
        <div className="stat-card-sub">{stats.mastered} / {stats.total} mastered</div>
      </div>
      <div className="stat-card">
        <div className="stat-card-label">🔄 To Retry</div>
        <div className="stat-card-value" style={{ color: 'var(--color-retry)' }}>{stats.retry}</div>
        <div className="stat-card-sub">tricky problems</div>
      </div>
      <div className="stat-card">
        <div className="stat-card-label">📦 Remaining</div>
        <div className="stat-card-value">{stats.available}</div>
        <div className="stat-card-sub">problems left</div>
      </div>
    </div>
  );
}
