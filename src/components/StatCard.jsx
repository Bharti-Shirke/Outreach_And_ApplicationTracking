function StatCard({
  title,
  value,
  change,
  icon,
  type = "navy",
}) {
  return (
    <div className={`stat-card ${type}`}>

      <div className="stat-card-top">

        <span>{title}</span>

        <div className="stat-card-icon">
          {icon}
        </div>

      </div>

      <h3>{value}</h3>

      <p>
        <span className="stat-positive">
          ↑ {change}
        </span>

        <span> from last month</span>
      </p>

    </div>
  );
}

export default StatCard;