import BookingService from "../service/booking.service.js";
import userModel from "../models/user.model.js";
class BookingController {
    bookingService = new BookingService();

    bookingCar = async (req, res) => {
        try {
            const newBooking = await this.bookingService.bookingCar(req.body);
            res.status(201).json({
                success: true,
                message: 'booking thành công',
                data: newBooking
            });
        } catch (error) {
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
    bookingFilter = async (req, res) => {
        try {
            const bookingDtos = await this.bookingService.bookingFilter(req.body);
            res.status(200).json({
                success: true,
                message: 'Filter booking thành công',
                data: bookingDtos
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    bookingUpdate = async (req, res) => {
        try {
            const booking = await this.bookingService.bookingUpdate(req.body);
            res.status(200).json({
                success: true,
                message: 'Update booking thành công',
                data: booking
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    bookingUpdateConfirm = async (req, res) => {
        try {
            const contract = await this.bookingService.bookingUpdateConfirm(req.body);
            res.status(200).json({
                success: true,
                message: 'Create contract thành công',
                data: contract
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    getBookingById = async (req, res) => {
        try {
            const booking = await this.bookingService.getBookingById(req.params.id);
            res.status(200).json({
                success: true,
                message: 'Get booking by id thành công',
                data: booking
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    getBookingByOwnerId = async (req, res) => {
        try {
            const bookingDtos = await this.bookingService.getBookingByOwnerId(req.user.id);
            res.status(200).json({
                success: true,
                message: 'Get booking by owner id thành công',
                data: bookingDtos
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
export default BookingController;