import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function MissionDetails() {
  const { id } = useParams();

  const [mission, setMission] = useState(null);

  useEffect(() => {
    loadMission();
  }, []);

  async function loadMission() {
    const res = await api.get(
      `/missions/${id}`
    );

    setMission(res.data);
  }

  if (!mission) return <h2>Loading...</h2>;

  return (
    <div className="details">
      <img
        src={mission.image}
        alt={mission.name}
      />

      <h1>{mission.name}</h1>

      <p>{mission.description}</p>

      <h3>Agency</h3>
      <p>{mission.agency}</p>

      <h3>Launch Year</h3>
      <p>{mission.launchYear}</p>

      <h3>Status</h3>
      <p>{mission.status}</p>
    </div>
  );
}

export default MissionDetails;