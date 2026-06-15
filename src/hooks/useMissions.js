import {
  useEffect,
  useState,
} from "react";

import api from "../services/api";

function useMissions() {
  const [missions, setMissions] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  useEffect(() => {
    fetchMissions();
  }, []);

  async function fetchMissions() {
    try {
      const response =
        await api.get("/missions");

      setMissions(response.data);
    } catch (err) {
      setError(
        "Unable to load missions"
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    missions,
    loading,
    error,
  };
}

export default useMissions;