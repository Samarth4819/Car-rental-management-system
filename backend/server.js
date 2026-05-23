import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB Atlas
mongoose.connect(MONGO_URI)
  .then(() => console.log('🚀 Connected to MongoDB successfully!'))
  .catch((err) => console.error('❌ MongoDB connection error:', err.message));

// 2. Define the Car Schema matching your Day 2 ER Diagram
const carSchema = new mongoose.Schema({
  make: { type: String, required: true },       // e.g., Porsche
  model: { type: String, required: true },      // e.g., 911 GT3
  year: { type: Number, required: true },       // e.g., 2024
  plate_number: { type: String, required: true, unique: true },
  category: { type: String, required: true, enum: ['Luxury', 'SUV', 'Sport', 'Sedan'] },
  price_per_day: { type: Number, required: true },
  status: { type: String, required: true, default: 'Available', enum: ['Available', 'Rented', 'Maintenance'] }
}, { timestamps: true });

const Car = mongoose.model('Car', carSchema);

// Define User Schema & Model
const userSchema = new mongoose.Schema({
  full_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  dl_number: { type: String },
  role: { type: String, default: 'customer', enum: ['customer', 'admin'] }
}, { timestamps: true });

// Password Hashing Middleware
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const User = mongoose.model('User', userSchema);

// 3. API Routes

// --- AUTH ROUTES ---
// POST: Register User
app.post('/api/auth/register', async (req, res) => {
  try {
    const { full_name, email, password, phone, dl_number, role } = req.body;
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    user = new User({ full_name, email, password, phone, dl_number, role });
    await user.save();
    res.status(201).json({ message: 'User registered successfully!' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// POST: Login User
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const payload = { id: user._id, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '1d' });

    res.json({
      message: 'Login successful!',
      token,
      user: {
        _id: user._id,
        full_name: user.full_name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// Test Route to clear 'Cannot GET /' error
app.get('/', (req, res) => {
  res.json({ message: "Car Rental Backend API is running perfectly!" });
});

// GET: Fetch all cars from the database
app.get('/api/cars', async (req, res) => {
  try {
    const cars = await Car.find();
    
    // IMPORTANT: We map the strict database fields to the exact keys your React frontend expects
    const formattedCars = cars.map(car => ({
      _id: car._id,
      make: car.make,
      model: car.model,
      year: car.year,
      type: car.category,                    // admin uses 'type'
      category: car.category,                // customer uses 'category'
      pricePerDay: car.price_per_day,        // admin uses 'pricePerDay'
      price_per_day: car.price_per_day,      // customer uses 'price_per_day'
      available: car.status === 'Available', // admin uses boolean 'available'
      status: car.status,                    // customer uses 'status'
      plate_number: car.plate_number         // customer uses 'plate_number'
    }));
    
    res.json(formattedCars);
  } catch (err) {
    res.status(500).json({ message: "Error fetching fleet data", error: err.message });
  }
});

// POST: Add a new premium vehicle to the database
app.post('/api/cars', async (req, res) => {
  try {
    const newCar = new Car({
      make: req.body.make,
      model: req.body.model,
      year: req.body.year,
      plate_number: req.body.plate_number,
      category: req.body.category,
      price_per_day: req.body.price_per_day,
      status: req.body.status || 'Available'
    });

    const savedCar = await newCar.save();
    res.status(201).json(savedCar);
  } catch (err) {
    res.status(400).json({ message: "Error saving vehicle", error: err.message });
  }
});

// POST: Seed route to quickly populate the database so your frontend isn't blank
app.post('/api/cars/seed', async (req, res) => { 
  try { 
    const defaultCars = [ 
      { make: 'Mercedes', model: 'AMG-GT', year: 2024, plate_number: 'ME-911-GT', category: 'Sport', price_per_day: 450, status: 'Available' }, 
      { make: 'BMW', model: 'X5 M-Comp', year: 2023, plate_number: 'BM-445-XX', category: 'SUV', price_per_day: 300, status: 'Available' }, 
      { make: 'Tesla', model: 'Model S Plaid', year: 2025, plate_number: 'TE-777-EL', category: 'Luxury', price_per_day: 250, status: 'Rented' } 
    ]; 
    await Car.deleteMany({}); 
    await Car.insertMany(defaultCars); 
    res.json({ message: 'Database seeded successfully with premium cars!' }); 
  } catch (error) { 
    res.status(500).json({ error: error.message }); 
  } 
});

// Start your Backend Engine
app.listen(PORT, () => {
  console.log(`📡 Server running smoothly on http://localhost:${PORT}`);
});