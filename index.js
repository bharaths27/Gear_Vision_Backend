// Backend/index.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 5001;
const NINJA_API_KEY = process.env.NINJA_API_KEY; // Using environment variables from Render
const MONGO_URI = process.env.MONGO_URI;

// --- UPDATED: Specific CORS Configuration ---
const corsOptions = {
  origin: 'https://bharaths27.github.io', // Allow requests from your frontend
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));


app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// ... (The rest of your API routes remain the same)
app.get('/api/car-info/:make/:model', async (req, res) => {
  const make = encodeURIComponent(req.params.make.toLowerCase());
  const model = encodeURIComponent(req.params.model.toLowerCase());
  const url = `https://api.api-ninjas.com/v1/cars?make=${make}&model=${model}`;
  try {
    const apiResponse = await fetch(url, { headers: { 'X-Api-Key': NINJA_API_KEY } });
    if (!apiResponse.ok) {
        throw new Error(`API call for car info failed`);
    }
    const data = await apiResponse.json();
    if (data.length === 0) return res.status(404).json({ error: 'Car model not found' });
    res.json(data);
  } catch (error) {
    console.error("Error in /api/car-info:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/', (req, res) => res.send('Welcome to Gear Vision API!'));
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));