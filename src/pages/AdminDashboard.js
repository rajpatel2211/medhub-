// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaTrash } from "react-icons/fa";
// import "./AdminDashboard.css";

// const AdminDashboard = () => {
//   const [users, setUsers] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const user = JSON.parse(localStorage.getItem("user"));
//     if (!token || user?.email !== "admin@medhub.com") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     const fetchUsers = async () => {
//         try {
//           const response = await fetch("http://localhost:5001/users", {
//             headers: { Authorization: `Bearer ${token}` },
//           });
//           if (!response.ok) throw new Error("Failed to fetch users");
//           const data = await response.json();
//           console.log("Fetched Users:", data);
      
//           const groupedUsers = data.map(user => {
//             const inventory = user.inventory_names ? user.inventory_names.split(',').map((name, index) => ({
//               name: name,
//               quantity: user.inventory_quantities.split(',')[index],
//             })) : [];
      
//             const donations = user.ngo_names ? user.ngo_names.split(',').map((name, index) => ({
//               ngo_name: name,
//               quantity: user.donation_quantities.split(',')[index],
//             })) : [];
      
//             return {
//               ...user,
//               inventory,
//               donations
//             };
//           });
      
//           setUsers(groupedUsers);
//         } catch (error) {
//           console.error(error);
//           alert("Failed to fetch users. Please try again.");
//         }
//       };
      
      
//     fetchUsers();
//   }, [navigate]);

//   const handleDeleteUser = async (userId) => {
//     const token = localStorage.getItem("token");
//     if (!window.confirm("Are you sure you want to delete this user?")) return;
//     try {
//       const response = await fetch(`http://localhost:5001/users/${userId}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!response.ok) throw new Error("Failed to delete user");
//       setUsers(users.filter((user) => user.id !== userId));
//       alert("User deleted successfully!");
//     } catch (error) {
//       console.error(error);
//       alert("Failed to delete user.");
//     }
//   };

//   return (
//     <div className="admin-dashboard-container">
//       <h1 className="dashboard-title">Admin Dashboard</h1>
//       <div className="table-container">
//         <table className="user-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Inventory</th>
//               <th>Donations</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {Array.isArray(users) && users.length > 0 ? (
//               users.map((user) => (
//                 <tr key={user.id}>
//                   <td>{user.name}</td>
//                   <td>
//                     {user.inventory.length > 0 ? (
//                       <ul>
//                         {user.inventory.map((item, index) => (
//                           <li key={index}>{item.name} - {item.quantity}</li>
//                         ))}
//                       </ul>
//                     ) : (
//                       "No Inventory"
//                     )}
//                   </td>
//                   <td>
//                     {user.donations.length > 0 ? (
//                       <ul>
//                         {user.donations.map((donation, index) => (
//                           <li key={index}>{donation.ngo_name} - {donation.quantity}</li>
//                         ))}
//                       </ul>
//                     ) : (
//                       "No Donations"
//                     )}
//                   </td>
//                   <td>
//                     <button className="delete-button" onClick={() => handleDeleteUser(user.id)}>
//                       <FaTrash />
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="4" className="no-users">No users found</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaTrash } from "react-icons/fa";
// import "./AdminDashboard.css";

// const AdminDashboard = () => {
//   const [users, setUsers] = useState([]);
//   const [searchId, setSearchId] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const user = JSON.parse(localStorage.getItem("user"));
//     if (!token || user?.email !== "admin@medhub.com") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     const fetchUsers = async () => {
//       try {
//         const response = await fetch("http://localhost:5001/users", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (!response.ok) throw new Error("Failed to fetch users");
//         const data = await response.json();
//         console.log("Fetched Users:", data);

//         setUsers(data);
//       } catch (error) {
//         console.error(error);
//         alert("Failed to fetch users. Please try again.");
//       }
//     };

//     fetchUsers();
//   }, [navigate]);

//   const handleDeleteUser = async (userId) => {
//     const token = localStorage.getItem("token");
//     if (!window.confirm("Are you sure you want to delete this user?")) return;
//     try {
//       const response = await fetch(`http://localhost:5001/users/${userId}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!response.ok) throw new Error("Failed to delete user");
//       setUsers(users.filter((user) => user.id !== userId));
//       alert("User deleted successfully!");
//     } catch (error) {
//       console.error(error);
//       alert("Failed to delete user.");
//     }
//   };

//   const filteredUsers = users.filter((user) => user.id.toString().includes(searchId));

//   return (
//     <div className="admin-dashboard-container">
//       <h1 className="dashboard-title">Admin Dashboard</h1>
//       <input
//         type="text"
//         placeholder="Search by Inventory ID..."
//         value={searchId}
//         onChange={(e) => setSearchId(e.target.value)}
//         className="search-input"
//       />
//       <table className="user-table" style={{ backgroundColor: "white" }}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Inventory</th>
//             <th>Donations</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Array.isArray(filteredUsers) && filteredUsers.length > 0 ? (
//             filteredUsers.map((user) => (
//               <tr key={user.id}>
//                 <td>{user.id}</td>
//                 <td>{user.name}</td>
//                 <td>{user.email}</td>
//                 <td>
//                   {user.inventory_names ? (
//                     <table>
//                       <thead>
//                         <tr>
//                           <th>Name</th>
//                           <th>Quantity</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {(user.inventory_ids || "").split(',').map((id, index) => (
//                           <tr key={index}>
//                             <td>{(user.inventory_names || "").split(',')[index]?.trim() || "Unknown"}</td>
//                             <td>{(user.inventory_quantities || "").split(',')[index]?.trim() || "0"}</td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   ) : "No Inventory"}
//                 </td>
//                 <td>
//                   {user.ngo_names ? (
//                     <table>
//                       <thead>
//                         <tr>
//                           <th>NGO Name</th>
//                           <th>Medicine</th>
//                           <th>Quantity</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {(user.ngo_names || "").split(',').map((ngo, index) => {
//                           const donationInventoryId = (user.donation_inventory_ids || "").split(',')[index]?.trim();
//                           const medicineIndex = (user.inventory_ids || "").split(',').indexOf(donationInventoryId);
//                           const medicineName = medicineIndex !== -1 ? (user.inventory_names || "").split(',')[medicineIndex]?.trim() : "Unknown";
//                           return (
//                             <tr key={index}>
//                               <td>{ngo.trim()}</td>
//                               <td>{medicineName}</td>
//                               <td>{(user.donation_quantities || "").split(',')[index]?.trim() || "0"}</td>
//                             </tr>
//                           );
//                         })}
//                       </tbody>
//                     </table>
//                   ) : "No Donations"}
//                 </td>
//                 <td>
//                   <button className="delete-button" onClick={() => handleDeleteUser(user.id)}>
//                     <FaTrash /> Delete User
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="6" className="no-users">No users found</td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default AdminDashboard;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [searchId, setSearchId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));
    if (!token || user?.email !== "admin@medhub.com") {
      localStorage.clear();
      navigate("/login");
      return;
    }

    const fetchUsers = async () => {
      try {
        const response = await fetch("http://localhost:5001/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error("Failed to fetch users");
        const data = await response.json();
        console.log("Fetched Users:", data);

        setUsers(data);
      } catch (error) {
        console.error(error);
        alert("Failed to fetch users. Please try again.");
      }
    };

    fetchUsers();
  }, [navigate]);

  const handleDeleteUser = async (userId) => {
    const token = localStorage.getItem("token");
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const response = await fetch(`http://localhost:5001/users/${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to delete user");
      setUsers(users.filter((user) => user.id !== userId));
      alert("User deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to delete user.");
    }
  };

  const filteredUsers = users.filter((user) => user.id.toString().includes(searchId));

  return (
    <div className="admin-dashboard-container">
      <h1 className="dashboard-title">Admin Dashboard</h1>
      <input
        type="text"
        placeholder="Search by Inventory ID..."
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
        className="search-input"
      />
      <table className="user-table" style={{ backgroundColor: "white" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Inventory</th>
            <th>Donations</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(filteredUsers) && filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  {user.inventory.length > 0 ? (
                    <table>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Quantity</th>
                        </tr>
                      </thead>
                      <tbody>
                        {user.inventory.map((item, index) => (
                          <tr key={index}>
                            <td>{item.name}</td>
                            <td>{item.quantity}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : "No Inventory"}
                </td>
                <td>
                  {user.inventory.some((item) => item.donations.length > 0) ? (
                    <table>
                      <thead>
                        <tr>
                          <th>NGO Name</th>
                          <th>Medicine</th>
                          <th>Quantity</th>
                        </tr>
                      </thead>
                      <tbody>
                        {user.inventory.map((item, index) =>
                          item.donations.map((donation, i) => (
                            <tr key={`${index}-${i}`}>
                              <td>{donation.ngo_name}</td>
                              <td>{item.name}</td>
                              <td>{donation.quantity}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  ) : "No Donations"}
                </td>
                <td>
                  <button className="delete-button" onClick={() => handleDeleteUser(user.id)}>
                    <FaTrash /> Delete User
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="no-users">No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;