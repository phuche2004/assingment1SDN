import http from 'http';
import config from './API/config/env.config.js';
import connectMongoDB from './API/config/mongo.config.js';
import express from 'express';
import indexRoute from './API/routes/index.route.js';
import { engine } from 'express-handlebars';
import cookieParser from 'cookie-parser';
import AuthMiddleware from './API/middleware/auth.middleware.js';
const app = express();
const port = config.port;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Set view engine
app.set('views', './API/view');

// Configure Handlebars

app.set('view engine', 'ejs'); // Default view engine

// Configure EJS (Express supports it natively, but we can be explicit if we want, or just let it be)
// No extra config needed for EJS usually if we just use res.render('file.ejs')

// Connect to MongoDB
connectMongoDB();

// Global Middleware for View Auth
const authMiddleware = new AuthMiddleware();
app.use(authMiddleware.attachUser);

// Use index routes
indexRoute(app);
const server = http.createServer(app);

server.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});
// function calculateRentalCost(startDate, endDate, pricePerDay) {
//     const start = new Date(startDate)
//     const end = new Date(endDate)
//     const diffTime = Math.abs(end - start)
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
//     const totalPrice = Number(diffDays * pricePerDay)
//     return totalPrice
// }
// async function isBookingOverlap(start, end, carId) {
//     const existingBookings = await Booking.find({ carId: carId })
//     for (const booking of existingBookings) {
//         const bookingStart = new Date(booking.startDate)
//         const bookingEnd = new Date(booking.endDate)
//         if (start < bookingEnd && end > bookingStart) {
//             return true
//         }
//     }
//     return false
// }

// const bookingCar = async (req, res) => {
//     try {

//         // Validate car exists first
//         const car = await Car.findById(req.body.carId)
//         if (!car) {
//             return res.status(404).json({ success: false, message: 'Car not found' })
//         }

//         // Use fallback for startDate if not provided
//         const startDate = req.body.startDate || new Date().toISOString().split('T')[0]
//         const endDate = req.body.endDate

//         // Validate dates
//         const startDateObj = new Date(startDate)
//         const endDateObj = new Date(endDate)
//         const today = new Date()
//         today.setHours(0, 0, 0, 0) // Reset time to start of day for comparison

//         // Check if booking is in the past
//         if (startDateObj < today) {
//             return res.status(400).json({ success: false, message: 'Cannot book in the past' })
//         }

//         // Check if endDate is before startDate
//         if (endDateObj <= startDateObj) {
//             return res.status(400).json({ success: false, message: 'End date must be after start date' })
//         }

//         const booking = {
//             userId: req.body.userId,
//             carId: req.body.carId,
//             startDate: startDate,
//             endDate: endDate,
//             totalPrice: calculateRentalCost(startDate, endDate, car.pricePerDay),
//             status: req.body.status
//         }
//         const isOverLap = await isBookingOverlap(startDate, endDate, req.body.carId)
//         if (isOverLap) {
//             return res.status(400).json({ success: false, message: 'Car is not available' })
//         }
//         const newBooking = await Booking.create(booking);
//         res.status(201).json({
//             success: true,
//             message: 'booking thành công',
//             data: newBooking
//         });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// // Define route for getting all cars

// app.post('/api/cars/booking', bookingCar);


// app.listen(port, () => {
//     console.log(`Server is running on port http://localhost:${port}`);
// });

