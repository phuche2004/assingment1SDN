import jwt from "jsonwebtoken";
import userDto from "../dto/user.dto.js";
import UserService from "../service/user.service.js";

class UserController {
    userService = new UserService();
    getUserBooking = async (req, res) => {
        try {
            const booking = await this.userService.getBookingUser(req.params.id);
            return res.status(200).json(
                {
                    message: "Get booking success",
                    booking
                }
            );
        } catch (error) {
            return res.status(500).json(
                {
                    message: "Get booking failed",
                    error: error.message
                }
            );
        }
    }
    register = async (req, res) => {
        try {
            const { name, email, password, role, phone, address } = req.body;
            const user = await this.userService.register(name, email, password, role, phone, address);
            // return res.status(200).json(
            //     {
            //         message: "Register success"
            //     }
            // );
            return res.redirect('/api/v1/user/login');
        } catch (error) {
            console.error(error);
            // return res.status(500).json(
            //     {
            //         message: "Register failed",
            //         error: error.message
            //     }
            // );
            return res.render('register.ejs', { error: error.message });
        }
    }
    login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await this.userService.login(email, password);
            const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);

            // Set token in cookie (HTTP Only for security)
            res.cookie('token', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 }); // 1 day

            // Redirect based on role
            if (user.role === 'admin') {
                return res.redirect('/api/v1/admin/dashboard');
            }
            return res.redirect('/');
        } catch (error) {
            console.error(error);
            // Re-render login with error message
            return res.render('login', { error: error.message, title: 'Login Failed' });
        }
    }

    renderProfile = async (req, res) => {
        try {
            const user = await this.userService.getUserById(req.user.id);
            const bookings = await this.userService.getBookingUser(req.user.id);
            res.render('user/profile', { user, bookings, title: 'My Profile' });
        } catch (error) {
            console.error(error);
            res.redirect('/api/v1/user/login');
        }
    }

    logout = (req, res) => {
        res.clearCookie('token');
        res.redirect('/api/v1/user/login');
    }
}

export default UserController;