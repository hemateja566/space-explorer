import { useEffect, useState } from "react";
import api from "../services/api";
import MissionCard from "../components/MissionCard";

function Missions() {
  const [missions, setMissions] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const [agency, setAgency] =
    useState("All");

  const [sortOrder, setSortOrder] =
    useState("");

  useEffect(() => {
    fetchMissions();
  }, []);

  async function fetchMissions() {
    const response =
      await api.get("/missions");

    setMissions(response.data);
  }

  async function deleteMission(id) {
    await api.delete(`/missions/${id}`);

    setMissions(
      missions.filter(
        (mission) =>
          mission.id !== id
      )
    );
  }

  let filteredMissions =
    missions.filter((mission) => {
      const matchSearch =
        mission.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchCategory =
        category === "All" ||
        mission.category === category;

      const matchAgency =
        agency === "All" ||
        mission.agency === agency;

      return (
        matchSearch &&
        matchCategory &&
        matchAgency
      );
    });

  if (sortOrder === "asc") {
    filteredMissions.sort(
      (a, b) =>
        a.launchYear -
        b.launchYear
    );
  }

  if (sortOrder === "desc") {
    filteredMissions.sort(
      (a, b) =>
        b.launchYear -
        a.launchYear
    );
  }

  return (
    <>
      <div className="filters">
        <input
          type="text"
          placeholder="Search Missions"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
        >
          <option>All</option>
          <option>
            Moon Mission
          </option>
          <option>
            Mars Mission
          </option>
          <option>
            Deep Space
          </option>
        </select>

        <select
          onChange={(e) =>
            setAgency(
              e.target.value
            )
          }
        >
          <option>All</option>
          <option>NASA</option>
          <option>ISRO</option>
          <option>ESA</option>
          <option>SpaceX</option>
        </select>

        <select
          onChange={(e) =>
            setSortOrder(
              e.target.value
            )
          }
        >
          <option value="">
            Sort By Year
          </option>

          <option value="asc">
            Oldest First
          </option>

          <option value="desc">
            Newest First
          </option>
        </select>
      </div>

      <div className="grid">
        {filteredMissions.map(
          (mission) => (
            <MissionCard
              key={mission.id}
              mission={mission}
              onDelete={
                deleteMission
              }
            />
          )
        )}
      </div>
    </>
  );
}

export default Missions;