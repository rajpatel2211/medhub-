import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Donate from "./pages/Donate";
import Inventory from "./pages/Inventory";
import ExpiryAlerts from "./pages/ExpiryAlerts";
import AdminDashboard from "./pages/AdminDashboard";


const RedirectOnRefresh = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Check if the page was loaded via a refresh
    if (performance.getEntriesByType("navigation")[0].type === "reload") {
      if (location.pathname !== "/") {
        navigate("/"); // Redirect to home only if not already there
      }
    }
  }, []); // ✅ Empty dependency array to run only once

  return null;
};


const App = () => {
  return (
    <Router>
      <Navbar />
      <RedirectOnRefresh /> {/* Handles the refresh case */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/expiry-alerts" element={<ExpiryAlerts />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
