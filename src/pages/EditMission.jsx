
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditMission() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [mission, setMission] = useState({
    name: "",
    agency: "",
    launchDate: "",
    status: "",
    destination: "",
    description: "",
    image: ""
  });

  useEffect(() => {
    fetchMission();
  }, []);

  async function fetchMission() {
    try {
      const res = await api.get(`/missions/${id}`);
      setMission(res.data);
    } catch (error) {
      console.error(error);
    }
  }

  function handleChange(e) {
    setMission({
      ...mission,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.put(`/missions/${id}`, mission);
      alert("Mission updated successfully!");
      navigate("/missions");
    } catch (error) {
      console.error(error);
      alert("Failed to update mission");
    }
  }

  return (
    <div className="form-container">
      <h1>Edit Mission</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Mission Name"
          value={mission.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="agency"
          placeholder="Agency"
          value={mission.agency}
          onChange={handleChange}
        />

        <input
          type="date"
          name="launchDate"
          value={mission.launchDate}
          onChange={handleChange}
        />

        <input
          type="text"
          name="status"
          placeholder="Status"
          value={mission.status}
          onChange={handleChange}
        />

        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={mission.destination}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={mission.image}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          rows="5"
          value={mission.description}
          onChange={handleChange}
        />

        <button type="submit">
          Update Mission
        </button>
      </form>
    </div>
  );
}

export default EditMission;
