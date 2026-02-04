import User from "../models/user.model.js";
import userDto from "../dto/user.dto.js";
import bookingDto from "../dto/bookingResponse.dto.js";
import Booking from "../models/booking.model.js";
import bcrypt from "bcrypt";
class UserService {
    getBookingUser = async (userId) => {
        try {
            const bookings = await Booking.find({ userId });
            if (!bookings || bookings.length === 0) {
                return []; // Return empty array instead of error for better UX
            }
            const bookingDtos = bookings.map(booking => new bookingDto(booking));
            return bookingDtos;
        } catch (error) {
            throw error;
        }
    }

    getUserById = async (id) => {
        try {
            const user = await User.findById(id);
            if (!user) throw new Error('User not found');
            return user;
        } catch (error) {
            throw error;
        }
    }
    login = async (email, password) => {
        try {
            const user = await User.findOne({ email });
            if (!user) {
                throw new Error('User not found');
            }
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                throw new Error('Incorrect password');
            }
            return user;
        } catch (error) {
            throw error;
        }
    }
    register = async (name, email, password, role, phone, address) => {
        try {
            const user = await User.findOne({ email });
            if (user) {
                throw new Error('User already exists');
            }
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = await User.create({ name, email, password: hashedPassword, role, phone, address });
            return userDto(newUser);
        } catch (error) {
            throw error;
        }
    }
}
export default UserService;