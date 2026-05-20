import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());          
app.use(express.json());  

// === OFFLINE MOCK DATABASE ===
// This lives in your computer's memory. No internet connection needed!
let carsCollection = [
  { id: 1, name: "Toyota Camry", type: "Sedan", pricePerDay: 50, available: true },
  { id: 2, name: "Ford Explorer", type: "SUV", pricePerDay: 80, available: true },
  { id: 3, name: "Tesla Model 3", type: "Electric", pricePerDay: 100, available: false }
];

// === CAR RENTAL ROUTES ===

// 1. Get all available cars
app.get('/api/cars', (req, res) => {
  res.json(carsCollection);
});

// 2. Add a new car to the system
app.post('/api/cars', (req, res) => {
  const newCar = {
    id: carsCollection.length + 1,
    name: req.body.name,
    type: req.body.type,
    pricePerDay: req.body.pricePerDay,
    available: true
  };
  carsCollection.push(newCar);
  res.status(201).json({ message: "✓ Car added successfully!", car: newCar });
});

// 3. Simple API status test
app.get('/', (req, res) => {
  res.json({ message: "Car Rental Offline Backend is running perfectly!" });
});

app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`✓ SUCCESS: Server is running on http://localhost:${PORT}`);
  console.log(`✓ OFFLINE DATABASE: Ready with ${carsCollection.length} cars.`);
  console.log(`==================================================\n`);
});