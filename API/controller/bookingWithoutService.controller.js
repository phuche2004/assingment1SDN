import bookingModel from "../models/booking.model.js";
import BookingResponseDto from "../dto/bookingResponse.dto.js";
import Car from "../models/car.model.js";
import contractModel from "../models/contract.model.js";
import calculateRentalCost from "../utils/calculateRentalCost.js";
import isBookingOverlap from "../utils/isBookingOverlap.js";
class BookingController {
    bookingFilter = async (req, res) => {
        try {
            const bookings = await bookingModel.find(req.body);
            const bookingDtos = bookings.map(booking => new BookingResponseDto(booking));
            res.status(200).json({
                success: true,
                message: 'Filter booking thành công',
                data: bookingDtos
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    bookingCar = async (req, res) => {
        try {
            // Validate car exists first
            const car = await Car.findById(req.body.carId)
            if (!car) {
                throw new Error('Car not found');
            }

            // Use fallback for startDate if not provided. Adjust for timezone to ensure we get "today" locally.
            const now = new Date();
            // Get local date string in YYYY-MM-DD format
            const startDate = req.body.startDate || new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().split('T')[0]
            const endDate = req.body.endDate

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
                userId: req.body.userId,
                carId: req.body.carId,
                startDate: startDate,
                endDate: endDate,
                totalPrice: calculateRentalCost(startDate, endDate, car.pricePerDay),
                status: req.body.status
            }
            const isOverLap = await isBookingOverlap(startDate, endDate, req.body.carId)
            if (isOverLap) {
                throw new Error('Car is not available');
            }
            const newBooking = await bookingModel.create(booking);
            res.status(201).json({
                success: true,
                message: 'booking thành công',
                data: newBooking
            });
            // return newBooking;
        }

        catch (error) {
            // Check for specific error messages to return 400 or 404
            if (error.message === 'Car not found') {
                return res.status(404).json({ success: false, message: error.message });
            }
            if (error.message === 'Cannot book in the past' ||
                error.message === 'End date must be after start date' ||
                error.message === 'Car is not available') {
                return res.status(400).json({ success: false, message: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
    bookingUpdate = async (req, res) => {
        try {
            const updatedBooking = await bookingModel.findByIdAndUpdate(
                req.body.id,
                req.body,
                { new: true, runValidators: true }
            );
            if (!updatedBooking) {
                throw new Error('Booking not found');
            }
            res.status(200).json({
                success: true,
                message: 'Update booking thành công',
                data: updatedBooking
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    bookingUpdateConfirm = async (req, res) => {
        try {

            const booking = await bookingModel.findById(req.body.id);
            if (!booking) {
                throw new Error('Booking not found');
            }

            // Check if contract already exists for this booking
            const existingContract = await contractModel.findOne({ bookingId: req.body.id });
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
                ownerId: car.ownerId,
                contractDate: new Date(),
                totalPrice: booking.totalPrice,
                status: 'active'
            }
            const newContract = await contractModel.create(contract);
            res.status(200).json({
                success: true,
                message: 'Update booking thành công',
                data: newContract
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
export default BookingController;