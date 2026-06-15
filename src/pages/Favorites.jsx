import { useSelector } from "react-redux";

import {
  removeFavorite,
} from "../features/favoriteSlice";

import { useDispatch } from "react-redux";

function Favorites() {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites.missions
  );

  return (
    <div className="favorites-page">
      <h1>Favorite Missions</h1>

      {favorites.length === 0 ? (
        <h2>
          No Favorite Missions Yet
        </h2>
      ) : (
        <div className="grid">
          {favorites.map((mission) => (
            <div
              key={mission.id}
              className="card"
            >
              <img
                src={mission.image}
                alt={mission.name}
              />

              <div className="card-content">
                <h3>{mission.name}</h3>

                <p>{mission.agency}</p>

                <p>{mission.status}</p>

                <button
                  onClick={() =>
                    dispatch(
                      removeFavorite(
                        mission.id
                      )
                    )
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;