import bookingModel from "../models/booking.model.js";
import BookingResponseDto from "../dto/bookingResponse.dto.js";
import Car from "../models/car.model.js";
import calculateRentalCost from "../utils/calculateRentalCost.js";
import isBookingOverlap from "../utils/isBookingOverlap.js";
import contractModel from "../models/contract.model.js";
import User from "../models/user.model.js";
import userModel from "../models/user.model.js";
class BookingService {
    bookingCar = async (bookingData) => {
        try {
            // Validate car exists first
            const car = await Car.findById(bookingData.carId)
            if (!car) {
                throw new Error('Car not found');
            }

            // Use fallback for startDate if not provided. Adjust for timezone to ensure we get "today" locally.
            const now = new Date(); // Moved up usage

            // Prevent owner from booking their own car
            if (car.ownerId && car.ownerId.toString() === bookingData.userId) {
                throw new Error('You cannot book your own car');
            }

            // Get local date string in YYYY-MM-DD format
            const startDate = bookingData.startDate || new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().split('T')[0]
            const endDate = bookingData.endDate

            // Validate dates
            const startDateObj = new Date(startDate)
            const endDateObj = new Date(endDate)
            const today = new Date()
            today.setHours(0, 0, 0, 0) // Reset time to start of day for comparison

            // Check if booking is in the past
            if (startDateObj < today) {
                throw new Error('Cannot book in the past');
            }

            // Check if endDate is before startDate
            if (endDateObj <= startDateObj) {
                throw new Error('End date must be after start date');
            }

            const booking = {
                userId: bookingData.userId,
                carId: bookingData.carId,
                startDate: startDate,
                endDate: endDate,
                totalPrice: calculateRentalCost(startDate, endDate, car.pricePerDay),
                status: bookingData.status
            }
            const isOverLap = await isBookingOverlap(startDate, endDate, bookingData.carId)
            if (isOverLap) {
                throw new Error('Car is not available');
            }
            const newBooking = await bookingModel.create(booking);
            return newBooking;
        } catch (error) {
            throw error;
        }
    }
    bookingFilter = async (query) => {
        try {
            const bookings = await bookingModel.find(query);
            const bookingDtos = bookings.map(booking => new BookingResponseDto(booking));
            return bookingDtos;
        } catch (error) {
            throw error;
        }
    }
    bookingUpdate = async (bookingData) => {
        try {
            const updatedBooking = await bookingModel.findByIdAndUpdate(
                bookingData.id,
                bookingData,
                { new: true, runValidators: true }
            );
            if (!updatedBooking) {
                throw new Error('Booking not found');
            }
            return updatedBooking;
        } catch (error) {
            throw error;
        }
    }
    bookingUpdateConfirm = async (Data) => {
        try {

            const booking = await bookingModel.findById(Data.id);

            if (!booking) {
                throw new Error('Booking not found');
            }

            // Check if contract already exists for this booking
            const existingContract = await contractModel.findOne({ bookingId: Data.id });
            if (existingContract) {
                throw new Error('Contract already exists for this booking');
            }

            const car = await Car.findById(booking.carId);
            if (!car) {
                throw new Error('Car not found');
            }

            const contract = {
                bookingId: booking._id,
                userId: booking.userId,
                carId: booking.carId,
                ownerId: car.ownerId, // Assuming 'ownerId' exists on Car model
                contractDate: new Date(),
                totalPrice: booking.totalPrice,
                status: "active"
            }
            const newContract = await contractModel.create(contract);
            return newContract;
        } catch (error) {
            throw error;
        }
    }
    getBookingById = async (id) => {
        try {
            const booking = await bookingModel.findById(id).populate('carId').populate('userId');
            if (!booking) {
                throw new Error('Booking not found');
            }
            return booking;
        } catch (error) {
            throw error;
        }
    }
    getBookingByOwnerId = async (ownerId) => {
        try {

            // Find all cars belonging to the owner
            const cars = await Car.find({ ownerId: ownerId });

            if (!cars.length) {
                throw new Error('No cars found for this owner');
            }

            const carIds = cars.map(car => car._id);

            // Find all bookings for these cars
            const bookings = await bookingModel.find({ carId: { $in: carIds } }).populate('carId');

            const bookingDtos = bookings.map(booking => new BookingResponseDto(booking));
            return bookingDtos;
        } catch (error) {
            throw error;
        }
    }
}
export default BookingService;