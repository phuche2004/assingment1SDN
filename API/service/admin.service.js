import bookingModel from "../models/booking.model.js";
import BookingResponseDto from "../dto/bookingResponse.dto.js";
import userModel from "../models/user.model.js";
import userDto from "../dto/user.dto.js";

class AdminService {
    getAllBooking = async () => {
        try {
            const bookings = await bookingModel.find().populate('userId').populate('carId');
            const bookingDtos = bookings.map(booking => {
                const dto = new BookingResponseDto(booking);
                // Manually attach populated data if DTO doesn't handle it
                dto.customerName = booking.userId ? booking.userId.name : 'Unknown';
                dto.carName = booking.carId ? (booking.carId.brand + ' ' + booking.carId.model) : 'Unknown Car';
                return dto;
            });
            return bookingDtos;
        } catch (error) {
            throw error;
        }
    }

    getAllUsers = async () => {
        try {
            const users = await userModel.find();
            const userDtos = users.map(user => userDto(user));
            return userDtos;
        } catch (error) {
            throw error;
        }
    }
}
export default AdminService;