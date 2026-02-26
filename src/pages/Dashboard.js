
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token"); // ✅ Ensure localStorage

    if (!token) {
      handleLogout();
      return;
    }

    const fetchUserData = async () => {
      try {
        const response = await fetch("http://localhost:5001/user", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ✅ Ensure correct token format
          },
        });

        console.log("📡 Fetching User Data, Status:", response.status); // ✅ Debugging log

        if (response.ok) {
          const data = await response.json();
          console.log("✅ User Data:", data); // ✅ Debugging log
          setUser(data);
        } else {
          console.error("❌ Unauthorized Access:", response.status);
          handleLogout();
        }
      } catch (error) {
        console.error("❌ Error fetching user details:", error);
        handleLogout();
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // ✅ Fix: Ensure localStorage is cleared
    navigate("/login");
  };

  if (loading) return <div className="loader">Loading...</div>;

  return (
    <div className="dashboard-container">
      {user ? (
        <>
          <h2>Welcome, {user.name}!</h2>
          <div className="button-container">
            <button className="dashboard-btn" onClick={() => navigate("/inventory")}>
              Inventory
            </button>
            <button className="dashboard-btn" onClick={() => navigate("/expiry-alerts")}>
              Expiry Alerts
            </button>
          </div>
        </>
      ) : (
        <h2>Redirecting to login...</h2>
      )}
    </div>
  );
};

export default Dashboard;
