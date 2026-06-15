import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Missions from "../pages/Missions";
import MissionDetails from "../pages/MissionDetails";

import AddMission from "../pages/AddMission";
import EditMission from "../pages/EditMission";

import Favorites from "../pages/Favorites";
import Dashboard from "../pages/Dashboard";
import CompareMissions from "../pages/CompareMissions";
import Timeline from "../pages/Timeline";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Logout from "../pages/Logout";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/missions"
        element={<Missions />}
      />

      <Route
        path="/missions/:id"
        element={<MissionDetails />}
      />

      <Route
        path="/favorites"
        element={<Favorites />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/compare"
        element={<CompareMissions />}
      />

      <Route
        path="/timeline"
        element={<Timeline />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/logout"
        element={<Logout />}
      />

      {/* Protected Routes */}

      <Route
        path="/add-mission"
        element={
          <ProtectedRoute>
            <AddMission />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-mission/:id"
        element={
          <ProtectedRoute>
            <EditMission />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;