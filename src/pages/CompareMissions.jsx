import { useEffect, useState } from "react";
import api from "../services/api";

function CompareMissions() {
  const [missions, setMissions] =
    useState([]);

  useEffect(() => {
    api
      .get("/missions")
      .then((res) =>
        setMissions(res.data)
      );
  }, []);

  return (
    <div className="compare-page">
      <h1>
        Compare Missions
      </h1>

      <div className="compare-grid">
        {missions.slice(0, 2).map(
          (mission) => (
            <div
              key={mission.id}
              className="compare-card"
            >
              <h2>
                {mission.name}
              </h2>

              <p>
                Agency:
                {mission.agency}
              </p>

              <p>
                Launch Year:
                {
                  mission.launchYear
                }
              </p>

              <p>
                Status:
                {mission.status}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default CompareMissions;