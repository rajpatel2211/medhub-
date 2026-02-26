import React from "react";
import "./Home.css";


const HomePage = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="title">Welcome to MedHub</h1>
        <p className="description">Manage your medical inventory efficiently!</p>
        {/* <div className="grid-container">
          <div className="card">Track Inventory</div>
          <div className="card">Order Medicines</div>
        </div> */}
      </div>
    </div>
  );
};

export default HomePage;
