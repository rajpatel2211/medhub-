// src/components/ExpiryNotification.js
import React, { useEffect } from 'react';

function ExpiryNotification() {
  useEffect(() => {
    const expiryDate = new Date('2025-02-01');
    const currentDate = new Date();
    const timeDiff = expiryDate - currentDate;
    
    if (timeDiff <= 7 * 24 * 60 * 60 * 1000) { // 7 days before expiry
      alert('A medicine is about to expire in 7 days!');
    }
  }, []);

  return <div>Expiry notification will be triggered for medicines soon.</div>;
}

export default ExpiryNotification;
