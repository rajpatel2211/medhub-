// import React, { useState, useEffect } from "react";
// import "./Donate.css";

// const Donate = () => {
//   const [inventory, setInventory] = useState([]);
//   const [selectedItem, setSelectedItem] = useState("");
//   const [ngoName, setNgoName] = useState("");
//   const [ngoContact, setNgoContact] = useState("");
//   const [ngoAddress, setNgoAddress] = useState("");

//   useEffect(() => {
//     fetch("http://localhost:5001/inventory", {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//     })
//       .then((res) => res.json())
//       .then((data) => setInventory(data))
//       .catch((err) => console.error("Error fetching inventory:", err));
//   }, []);

//   const handleDonate = async (e) => {
//     e.preventDefault();
//     if (!selectedItem || !ngoName || !ngoContact || !ngoAddress) {
//       alert("Please fill in all fields.");
//       return;
//     }

//     const donationData = {
//       item_id: selectedItem,
//       ngo_name: ngoName,
//       ngo_contact: ngoContact,
//       ngo_address: ngoAddress,
//     };

//     try {
//       const response = await fetch("http://localhost:5001/donate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//         body: JSON.stringify(donationData),
//       });

//       if (response.ok) {
//         alert("Donation successful!");
//         setSelectedItem("");
//         setNgoName("");
//         setNgoContact("");
//         setNgoAddress("");
//       } else {
//         alert("Failed to donate. Try again.");
//       }
//     } catch (error) {
//       console.error("Error during donation:", error);
//     }
//   };

//   return (
//     <div className="donate-container">
//       <h2>Donate Inventory Items</h2>
//       <form className="donate-form" onSubmit={handleDonate}>
//         <label>Choose an Item:</label>
//         <select value={selectedItem} onChange={(e) => setSelectedItem(e.target.value)}>
//           <option value="">Select an item</option>
//           {inventory.map((item) => (
//             <option key={item.id} value={item.id}>
//               {item.name} (Expires: {item.expiry_date})
//             </option>
//           ))}
//         </select>

//         <label>NGO Name:</label>
//         <input
//           type="text"
//           value={ngoName}
//           onChange={(e) => setNgoName(e.target.value)}
//           required
//         />

//         <label>NGO Contact:</label>
//         <input
//           type="text"
//           value={ngoContact}
//           onChange={(e) => setNgoContact(e.target.value)}
//           required
//         />

//         <label>NGO Address:</label>
//         <textarea
//           value={ngoAddress}
//           onChange={(e) => setNgoAddress(e.target.value)}
//           required
//         />

//         <button type="submit">Donate</button>
//       </form>
//     </div>
//   );
// };

// export default Donate;
import React, { useState, useEffect } from "react";
import Select from "react-select";
import "./Donate.css";

const Donate = () => {
  const [inventory, setInventory] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [ngoName, setNgoName] = useState("");
  const [ngoContact, setNgoContact] = useState("");
  const [ngoAddress, setNgoAddress] = useState("");

  useEffect(() => {
    fetch("http://localhost:5001/inventory", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const today = new Date();
        const filteredInventory = data.filter(
          (item) => new Date(item.expiry_date) > today
        );
        setInventory(filteredInventory);
      })
      .catch((err) => console.error("Error fetching inventory:", err));
  }, []);

  const handleItemChange = (selectedOptions) => {
    setSelectedItems(selectedOptions);
  };

  const handleQuantityChange = (itemId, quantity) => {
    setQuantities((prev) => ({
      ...prev,
      [itemId]: quantity,
    }));
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    if (!selectedItems.length || !ngoName || !ngoContact || !ngoAddress) {
      alert("Please fill in all fields.");
      return;
    }

    const donationData = {
      items: selectedItems.map((item) => ({
        item_id: item.value,
        quantity: quantities[item.value] || 1,
      })),
      ngo_name: ngoName,
      ngo_contact: ngoContact,
      ngo_address: ngoAddress,
    };

    try {
      const response = await fetch("http://localhost:5001/donate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(donationData),
      });

      if (response.ok) {
        alert("Donation successful!");
        setSelectedItems([]);
        setQuantities({});
        setNgoName("");
        setNgoContact("");
        setNgoAddress("");
      } else {
        alert("Failed to donate. Try again.");
      }
    } catch (error) {
      console.error("Error during donation:", error);
    }
  };

  return (
    <div className="donate-container">
      <h2 className="donate-title">Donate Inventory Items</h2>
      <form className="donate-form" onSubmit={handleDonate}>
        <div className="form-group">
          <label>Choose Items:</label>
          <Select
            options={inventory.map((item) => ({
              value: item.id,
              label: `${item.name} (Expires: ${item.expiry_date})`,
            }))}
            isMulti
            className="multi-select"
            onChange={handleItemChange}
            value={selectedItems}
          />
        </div>

        {selectedItems.length > 0 && (
          <div className="quantity-container">
            {selectedItems.map((item) => (
              <div key={item.value} className="quantity-group">
                <span>{item.label}</span>
                <input
                  type="number"
                  min="1"
                  className="quantity-input"
                  value={quantities[item.value] || ""}
                  placeholder="Quantity"
                  onChange={(e) =>
                    handleQuantityChange(item.value, parseInt(e.target.value))
                  }
                  required
                />
              </div>
            ))}
          </div>
        )}

        <div className="form-group">
          <label>NGO Name:</label>
          <input
            type="text"
            className="input-field"
            value={ngoName}
            onChange={(e) => setNgoName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>NGO Contact:</label>
          <input
            type="text"
            className="input-field"
            value={ngoContact}
            onChange={(e) => setNgoContact(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>NGO Address:</label>
          <textarea
            className="input-field"
            value={ngoAddress}
            onChange={(e) => setNgoAddress(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="donate-btn">Donate</button>
      </form>
    </div>
  );
};

export default Donate;
