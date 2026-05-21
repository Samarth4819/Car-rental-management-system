import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neon_fleet';

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI).then(() => console.log('✅ SUCCESS: Connected to MongoDB')).catch(err => console.error('❌ ERROR: Failed to connect to MongoDB:', err.message));

const carSchema = new mongoose.Schema({ make: { type: String, required: true }, model: { type: String, required: true }, year: { type: Number, required: true }, plate_number: { type: String, required: true, unique: true }, category: { type: String, required: true }, pricePerDay: { type: Number, required: true }, available: { type: Boolean, default: true } }, { timestamps: true });

const Car = mongoose.model('Car', carSchema);

app.get('/api/cars', async (req, res) => { try { const cars = await Car.find(); const formattedCars = cars.map(car => ({ _id: car._id, make: car.make, model: car.model, year: car.year, type: car.category, pricePerDay: car.pricePerDay, available: car.available })); res.json(formattedCars); } catch (error) { res.status(500).json({ error: error.message }); } });

app.post('/api/cars', async (req, res) => { try { const newCar = new Car(req.body); const savedCar = await newCar.save(); res.status(201).json({ message: '✅ Car added successfully!', car: savedCar }); } catch (error) { res.status(400).json({ error: error.message }); } });

app.post('/api/cars/seed', async (req, res) => { try { const defaultCars = [ { make: 'Mercedes', model: 'AMG-GT', year: 2024, plate_number: 'ME-911-GT', category: 'Sport', pricePerDay: 450, available: true }, { make: 'BMW', model: 'X5 M-Comp', year: 2023, plate_number: 'BM-445-XX', category: 'SUV', pricePerDay: 300, available: true }, { make: 'Tesla', model: 'Model S Plaid', year: 2025, plate_number: 'TE-777-EL', category: 'Luxury', pricePerDay: 250, available: false } ]; await Car.deleteMany({}); await Car.insertMany(defaultCars); res.json({ message: 'Database seeded successfully with premium cars!' }); } catch (error) { res.status(500).json({ error: error.message }); } });

app.listen(PORT, () => { console.log('✅ SUCCESS: Server is running on port ' + PORT); });
