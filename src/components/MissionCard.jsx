import { Link } from "react-router-dom";

import { useDispatch } from "react-redux";

import {
  addFavorite,
} from "../features/favoriteSlice";

function MissionCard({
  mission,
  onDelete,
}) {
  const dispatch = useDispatch();

  function handleFavorite() {
    dispatch(addFavorite(mission));
  }

  return (
    <div className="card">
      <img
        src={mission.image}
        alt={mission.name}
      />

      <div className="card-content">
        <h3>{mission.name}</h3>

        <p>{mission.agency}</p>

        <span>{mission.category}</span>

        <button
          className="favorite-btn"
          onClick={handleFavorite}
        >
          ⭐ Favorite
        </button>

        <div className="card-buttons">
          <Link
            to={`/missions/${mission.id}`}
          >
            View
          </Link>

          <Link
            to={`/edit-mission/${mission.id}`}
          >
            Edit
          </Link>

          <button
            onClick={() =>
              onDelete(mission.id)
            }
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default MissionCard;