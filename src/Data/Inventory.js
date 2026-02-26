import React, { useState } from 'react';
import { inventoryData as initialData } from '../Data/inventoryData';

const Inventory = () => {
  // Use state to manage the inventory list and form inputs
  const [inventory, setInventory] = useState(initialData);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expiryDate, setExpiryDate] = useState('');

  // Function to handle adding a new item to the inventory
  const handleAddItem = (e) => {
    e.preventDefault();

    // Create a new item object
    const newItem = {
      id: inventory.length + 1, // Increment ID based on array length
      name,
      quantity: parseInt(quantity), // Ensure quantity is a number
      expiryDate,
    };

    // Add the new item to the inventory state
    setInventory([...inventory, newItem]);

    // Clear form inputs
    setName('');
    setQuantity('');
    setExpiryDate('');
  };

  return (
    <div className="inventory-container" style={{ padding: '20px' }}>
      <h1>Inventory</h1>

      {/* Form to add new inventory items */}
      <form onSubmit={handleAddItem} style={{ marginBottom: '20px' }}>
        <div>
          <label>Item Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              marginLeft: '10px',
              padding: '5px',
              borderRadius: '5px',
              border: '1px solid #ddd',
            }}
          />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label>Quantity:</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
            style={{
              marginLeft: '10px',
              padding: '5px',
              borderRadius: '5px',
              border: '1px solid #ddd',
            }}
          />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label>Expiry Date:</label>
          <input
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            required
            style={{
              marginLeft: '10px',
              padding: '5px',
              borderRadius: '5px',
              border: '1px solid #ddd',
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            backgroundColor: '#800080',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '10px',
          }}
        >
          Add Item
        </button>
      </form>

      {/* Display the inventory in a table */}
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginTop: '20px',
          textAlign: 'left',
        }}
      >
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>ID</th>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Item Name</th>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Quantity</th>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Expiry Date</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item.id}>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>{item.id}</td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>{item.name}</td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>{item.quantity}</td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>{item.expiryDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Inventory;
