
import { useEffect, useState } from "react";
import api from "../services/api";
import CompareCard from "../components/CompareCard";

function CompareMissions() {
  const [missions, setMissions] = useState([]);
  const [mission1Id, setMission1Id] = useState("");
  const [mission2Id, setMission2Id] = useState("");

  useEffect(() => {
    fetchMissions();
  }, []);

  async function fetchMissions() {
    const res = await api.get("/missions");
    setMissions(res.data);
  }

  const mission1 = missions.find(
    (m) => m.id === Number(mission1Id)
  );

  const mission2 = missions.find(
    (m) => m.id === Number(mission2Id)
  );

  return (
    <div className="compare-container">
      <h1>Compare Missions</h1>

      <div className="selectors">
        <select
          value={mission1Id}
          onChange={(e) =>
            setMission1Id(e.target.value)
          }
        >
          <option value="">
            Select Mission 1
          </option>

          {missions.map((mission) => (
            <option
              key={mission.id}
              value={mission.id}
            >
              {mission.name}
            </option>
          ))}
        </select>

        <select
          value={mission2Id}
          onChange={(e) =>
            setMission2Id(e.target.value)
          }
        >
          <option value="">
            Select Mission 2
          </option>

          {missions.map((mission) => (
            <option
              key={mission.id}
              value={mission.id}
            >
              {mission.name}
            </option>
          ))}
        </select>
      </div>

      {mission1 && mission2 && (
        <>
          <div className="compare-images">
            <div>
              <img
                src={mission1.image}
                alt={mission1.name}
              />
              <h2>{mission1.name}</h2>
            </div>

            <div>
              <img
                src={mission2.image}
                alt={mission2.name}
              />
              <h2>{mission2.name}</h2>
            </div>
          </div>

          <CompareCard
            title="Agency"
            mission1={mission1}
            mission2={mission2}
            field="agency"
          />

          <CompareCard
            title="Launch Date"
            mission1={mission1}
            mission2={mission2}
            field="launchDate"
          />

          <CompareCard
            title="Status"
            mission1={mission1}
            mission2={mission2}
            field="status"
          />

          <CompareCard
            title="Destination"
            mission1={mission1}
            mission2={mission2}
            field="destination"
          />

          <CompareCard
            title="Description"
            mission1={mission1}
            mission2={mission2}
            field="description"
          />
        </>
      )}
    </div>
  );
}

export default CompareMissions;

