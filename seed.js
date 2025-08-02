// Backend/seed.js
const mongoose = require('mongoose');
const Car = require('./models/Car');

// Use the same connection string you used in index.js
mongoose.connect('mongodb+srv://Bharath2705:YkGQ3HYi9MYtJrrJ@cluster0.5tupc.mongodb.net/gearvision?retryWrites=true&w=majority&appName=Cluster0')
  .then(async () => {
    console.log('MongoDB connected for seeding');

    // Optional: Clear existing data
    await Car.deleteMany({});

    // Insert sample Audi cars
    const sampleCars = [
      {
        make: 'Audi',
        model: 'A4',
        year: 2023,
        modelUrl: 'https://example.com/audi-a4.glb'
      },
      {
        make: 'Audi',
        model: 'R8',
        year: 2022,
        modelUrl: 'https://example.com/audi-r8.glb'
      },
      {
        make: 'Audi',
        model: 'Q7',
        year: 2023,
        modelUrl: 'https://example.com/audi-q7.glb'
      }
    ];

    await Car.insertMany(sampleCars);
    console.log('Sample cars inserted');

    // Close the DB connection
    mongoose.connection.close();
  })
  .catch(err => console.error('Seeding error:', err));
