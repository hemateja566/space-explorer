import { createSlice } from "@reduxjs/toolkit";

const storedFavorites =
  JSON.parse(
    localStorage.getItem("favorites")
  ) || [];

const favoriteSlice = createSlice({
  name: "favorites",

  initialState: {
    missions: storedFavorites,
  },

  reducers: {
    addFavorite: (state, action) => {
      const exists = state.missions.find(
        (mission) =>
          mission.id === action.payload.id
      );

      if (!exists) {
        state.missions.push(action.payload);

        localStorage.setItem(
          "favorites",
          JSON.stringify(state.missions)
        );
      }
    },

    removeFavorite: (state, action) => {
      state.missions =
        state.missions.filter(
          (mission) =>
            mission.id !== action.payload
        );

      localStorage.setItem(
        "favorites",
        JSON.stringify(state.missions)
      );
    },
  },
});

export const {
  addFavorite,
  removeFavorite,
} = favoriteSlice.actions;

export default favoriteSlice.reducer;