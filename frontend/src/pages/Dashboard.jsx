import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard()
      .then(setStats)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p>Loading dashboard...</p>;

  const cards = [
    ["Total Reports", stats.totalReports],
    ["Lost Items", stats.lostItems],
    ["Found Items", stats.foundItems],
    ["Open Reports", stats.openReports],
    ["Returned Items", stats.returnedItems],
  ];

  return (
    <section>
      <h1>Dashboard</h1>
      <div className="stat-grid">
        {cards.map(([label, value]) => (
          <article className="stat-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
