const express = require('express');
const router = express.Router();
const Inventory = require('../models/Inventory');

// Get all inventory items
router.get('/', async (req, res) => {
  const items = await Inventory.find();
  res.json(items);
});

// Add a new inventory item
router.post('/', async (req, res) => {
  const { name, quantity, expiryDate } = req.body;

  const newItem = new Inventory({ name, quantity, expiryDate });
  await newItem.save();

  res.status(201).json(newItem);
});

// Delete an inventory item
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  await Inventory.findByIdAndDelete(id);
  res.json({ message: 'Item deleted' });
});

module.exports = router;
