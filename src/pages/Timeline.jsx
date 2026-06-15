import { useEffect, useState } from "react";
import api from "../services/api";

function Timeline() {
  const [missions, setMissions] =
    useState([]);

  useEffect(() => {
    fetchMissions();
  }, []);

  async function fetchMissions() {
    const response =
      await api.get("/missions");

    const sorted =
      response.data.sort(
        (a, b) =>
          a.launchYear -
          b.launchYear
      );

    setMissions(sorted);
  }

  return (
    <div className="timeline-page">
      <h1>🚀 Mission Timeline</h1>

      {missions.map((mission) => (
        <div
          key={mission.id}
          className="timeline-item"
        >
          <h2>
            {mission.launchYear}
          </h2>

          <h3>
            {mission.name}
          </h3>

          <p>{mission.agency}</p>
        </div>
      ))}
    </div>
  );
}

export default Timeline;