// src/components/InventoryItem.js
import React from 'react';

function InventoryItem({ medicine }) {
  return (
    <li>
      <h2>{medicine.name}</h2>
      <p>Quantity: {medicine.quantity}</p>
      <p>Expiry: {medicine.expiry}</p>
    </li>
  );
}

export default InventoryItem;
