import { Router } from "express";
import AuthMiddleware from "../middleware/auth.middleware.js";
import AdminController from "../controller/admin.controller.js";
class AdminRoute {
    constructor() {
        this.router = Router();
        this.authMiddleware = new AuthMiddleware();
        this.adminController = new AdminController();
        this.router.get('/booking/summary', this.authMiddleware.verifyToken, this.authMiddleware.verifyRole(['admin']), this.adminController.getAllBooking);
        this.router.get('/dashboard', this.authMiddleware.verifyToken, this.authMiddleware.verifyRole(['admin']), this.adminController.renderDashboard);
    }
}
export default AdminRoute;