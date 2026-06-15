import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  useState,
  useEffect,
} from "react";

import api from "../services/api";

function EditMission() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({});

  useEffect(() => {
    api
      .get(`/missions/${id}`)
      .then((res) =>
        setFormData(res.data)
      );
  }, []);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await api.put(
      `/missions/${id}`,
      formData
    );

    navigate("/missions");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name || ""}
        onChange={handleChange}
      />

      <button>Update Mission</button>
    </form>
  );
}

export default EditMission;