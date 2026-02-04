import AdminService from "../service/admin.service.js";
class AdminController {
    adminService = new AdminService();
    getAllBooking = async (req, res) => {
        try {
            const bookingDtos = await this.adminService.getAllBooking();
            return res.status(200).json(bookingDtos);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    renderDashboard = async (req, res) => {
        try {
            const bookings = await this.adminService.getAllBooking();
            const users = await this.adminService.getAllUsers();
            res.render('admin/dashboard', { bookings, users, title: 'Admin Dashboard' });
        } catch (error) {
            console.error(error);
            res.redirect('/api/v1/user/login');
        }
    }
}
export default AdminController; 