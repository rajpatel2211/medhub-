// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./Inventory.css";

// const ExpiryAlert = () => {
//   const [expiredItems, setExpiredItems] = useState([]);

//   useEffect(() => {
//     fetchExpiredItems();
//   }, []);

//   const fetchExpiredItems = () => {
//     const token = localStorage.getItem("token");
//     if (!token) return;

//     axios
//       .get("http://localhost:5001/expiry-alerts", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => {
//         console.log("Fetched Expired Items:", res.data);
//         setExpiredItems(res.data);
//       })
//       .catch((err) => console.error("Error fetching expired items:", err));
//   };

//   return (
//     <div className="inventory-container">
//       <h2 className="inventory-title">🚨 Expired Items Alert</h2>
//       <div className="inventory-table-container expired-alert">
//         <table className="inventory-table expired-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Quantity</th>
//               <th>Price</th>
//               <th>Category</th>
//               <th>Expiry Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             {expiredItems.length > 0 ? (
//               expiredItems.map((item) => (
//                 <tr key={item.id}>
//                   <td>{item.name}</td>
//                   <td>{item.quantity}</td>
//                   <td>${item.price}</td>
//                   <td>{item.category}</td>
//                   <td className="expired-date">{new Date(item.expiry_date).toLocaleDateString()}</td>
//                 </tr>
//               ))
//             ) : (
//               <tr><td colSpan="5">No expired items</td></tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ExpiryAlert;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import axios from "axios";
import "./ExpiryAlerts.css";

const ExpiryAlert = () => {
  const [expiredItems, setExpiredItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchExpiredItems();
  }, []);

  const fetchExpiredItems = () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:5001/expiry-alerts", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log("Fetched Expired Items:", res.data);
        setExpiredItems(res.data);
      })
      .catch((err) => console.error("Error fetching expired items:", err));
  };

  return (
    <div className="expiry-alerts-container">
      {/* Back Button in Top-Left */}
      <button className="back-button" onClick={() => navigate("/dashboard")}>⬅</button>
        <FaArrowLeft className="back-icon" /> 

      {/* Title */}
      <h2 className="expiry-alerts-title">🚨 Expired Items Alert</h2>

      {/* Expired Items Table */}
      <table className="expiry-alerts-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Category</th>
            <th>Expiry Date</th>
          </tr>
        </thead>
        <tbody>
          {expiredItems.length > 0 ? (
            expiredItems.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>${item.price}</td>
                <td>{item.category}</td>
                <td className="expired-date">
                  {new Date(item.expiry_date).toLocaleDateString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="no-expiry-alerts">
                No expired items
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ExpiryAlert;
