import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import UserProfile from "../pages/UserProfile";
import Layout from "../components/Layout";
import { isAuthenticated } from "../api/auth.utils";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={isAuthenticated() ? "/home" : "/login"} />} />
      <Route path="/login" element={isAuthenticated() ? <Navigate to="/home" /> : <Login />} />
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<UserProfile />} />
      </Route>
    </Routes>
  );
}
