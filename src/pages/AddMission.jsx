import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddMission() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      agency: "",
      category: "",
      image: "",
      description: ""
    });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await api.post(
      "/missions",
      formData
    );

    navigate("/missions");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Mission Name"
        onChange={handleChange}
      />

      <input
        name="agency"
        placeholder="Agency"
        onChange={handleChange}
      />

      <input
        name="category"
        placeholder="Category"
        onChange={handleChange}
      />

      <input
        name="image"
        placeholder="Image URL"
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
      />

      <button>Add Mission</button>
    </form>
  );
}

export default AddMission;