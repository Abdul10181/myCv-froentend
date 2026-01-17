const StatsPanel = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="card p-3 mt-3">
      <h5>Statistics</h5>
      <ul className="list-group">
        {Object.entries(stats).map(([key, value]) => (
          <li key={key} className="list-group-item d-flex justify-content-between">
            <strong>{key}</strong>
            <span>{value ?? "N/A"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StatsPanel;
