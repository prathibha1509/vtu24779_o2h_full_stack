import "./StatsCards.css";

function StatCard({ value, label, icon, colorClass }) {
  return (
    <div className={`stat-card card ${colorClass}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

function StatsCards({ stats }) {
  return (
    <div className="stats-grid">
      <StatCard
        value={stats.total}
        label="Total Tasks"
        icon="📋"
        colorClass="stat-total"
      />
      <StatCard
        value={stats.pending}
        label="Pending"
        icon="⏳"
        colorClass="stat-pending"
      />
      <StatCard
        value={stats.inProgress}
        label="In Progress"
        icon="🔄"
        colorClass="stat-inprogress"
      />
      <StatCard
        value={stats.completed}
        label="Completed"
        icon="✅"
        colorClass="stat-completed"
      />
    </div>
  );
}

export default StatsCards;
