
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Inventory.css";

const Inventory = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    price: "",
    category: "",
    expiry_date: "",
    Prescription_Time: "",
    userId: localStorage.getItem("userId") || "", 
  });

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const response = await axios.get("http://localhost:5001/inventory", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        console.log("Fetched Data:", response.data);
  
        const formattedItems = response.data.map(item => ({
          ...item,
          expiry_date: item.expiry_date 
            ? new Date(item.expiry_date).toISOString().split("T")[0] 
            : "",
          prescription_time: item.prescription_time && item.prescription_time !== "00:00:00"
            ? item.prescription_time 
            : "N/A" // ✅ Ensure it never shows "00:00:00"
        }));
  
        setItems(formattedItems);
      } catch (error) {
        console.error("❌ Error fetching inventory:", error);
      }
    };
  
    fetchInventory();
  }, []);
  
 
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
  
    if (!token) {
      alert("⚠️ No token found. Please log in first.");
      return;
    }
  
    const formattedTime = formData.Prescription_Time
      ? formData.Prescription_Time  // Ensure correct format
      : null;
  
    try {
      const response = await axios.post("http://localhost:5001/inventory", {
        ...formData,
        Prescription_Time: formattedTime,
        userId,
      }, { headers: { Authorization: `Bearer ${token}` } });
  
      if (response.status === 201) {
        alert("✅ Item added successfully!");
  
        // ✅ Directly update inventory list without needing a refresh
        setItems((prevItems) => [
          ...prevItems,
          { ...response.data, prescription_time: formattedTime }
        ]);
  
        // ✅ Reset form
        setFormData({ name: "", quantity: "", price: "", category: "", expiry_date: "", Prescription_Time: "" });
      }
    } catch (error) {
      console.error("❌ Error adding inventory:", error);
      alert("⚠️ Something went wrong. Please try again!");
    }
  };
  
  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:5001/inventory/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setItems(items.filter((item) => item.id !== id));
    } catch (error) {
      console.error("❌ Error deleting inventory:", error);
      alert("⚠️ Unable to delete item.");
    }
  };

  return (
    <div className="inventory-container">
      <button className="back-button" onClick={() => navigate("/Dashboard")}>⬅</button>
      <h2 className="inventory-title">Inventory Management</h2>

      <div className="inventory-card">
        <h3>Add New Item</h3>
        <form className="inventory-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Item Name" value={formData.name} onChange={handleChange} required />
          <input type="number" name="quantity" placeholder="Quantity" value={formData.quantity} onChange={handleChange} required />
          <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
          <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} required />
          <input type="date" name="expiry_date" value={formData.expiry_date} onChange={handleChange} required />
          <input  type="time" name="Prescription_Time" value={formData.Prescription_Time}  onChange={handleChange}  required 
/>

          <button type="submit">Add Item</button>
        </form>
      </div>

      <div className="inventory-table-container">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Category</th>
              <th>Expiry Date</th>
              <th>Prescription Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                  <td>{item.category}</td>
                  <td>{item.expiry_date}</td>
                  <td>{item.prescription_time && item.prescription_time !== "00:00:00" ? item.prescription_time : "N/A"}</td>



                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No items in inventory</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
