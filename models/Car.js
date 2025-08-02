// Backend/models/Car.js
const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  modelUrl: { type: String, required: true }, // URL to your 3D model (GLB)
});

module.exports = mongoose.model('Car', CarSchema);
