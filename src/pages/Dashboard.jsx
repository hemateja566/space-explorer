import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [missions, setMissions] =
    useState([]);

  useEffect(() => {
    api
      .get("/missions")
      .then((res) =>
        setMissions(res.data)
      );
  }, []);

  const totalMissions =
    missions.length;

  const nasaCount =
    missions.filter(
      (m) => m.agency === "NASA"
    ).length;

  const isroCount =
    missions.filter(
      (m) => m.agency === "ISRO"
    ).length;

  return (
    <div className="dashboard">
      <h1>
        Space Mission Dashboard
      </h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>
            {totalMissions}
          </h2>
          <p>Total Missions</p>
        </div>

        <div className="stat-card">
          <h2>{nasaCount}</h2>
          <p>NASA Missions</p>
        </div>

        <div className="stat-card">
          <h2>{isroCount}</h2>
          <p>ISRO Missions</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;