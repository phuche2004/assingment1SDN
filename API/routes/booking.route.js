import { Router } from "express";
import BookingController from "../controller/booking.controller.js";
import BookingWithoutServiceController from "../controller/bookingWithoutService.controller.js";
import AuthMiddleware from "../middleware/auth.middleware.js";
class BookingRoute {
    router = Router();
    bookingController = new BookingController();
    bookingWithoutServiceController = new BookingWithoutServiceController();
    authMiddleware = new AuthMiddleware();
    constructor() {
        this.router.post('/', this.authMiddleware.verifyToken, this.authMiddleware.verifyRole(['customer', 'owner']), this.bookingController.bookingCar);
        this.router.post('/filter', this.bookingController.bookingFilter);
        this.router.put('/update', this.authMiddleware.verifyToken, this.authMiddleware.verifyRole(['owner', 'customer']), this.bookingController.bookingUpdate);
        this.router.put('/updateConfirm', this.authMiddleware.verifyToken, this.authMiddleware.verifyRole(['owner', 'customer']), this.bookingController.bookingUpdateConfirm);
        this.router.get('/owner', this.authMiddleware.verifyToken, this.authMiddleware.verifyRole(['owner']), this.bookingController.getBookingByOwnerId);
        this.router.get('/:id', this.bookingController.getBookingById);

        // this.router.post('/filterWithoutService', this.bookingWithoutServiceController.bookingFilter);
        // this.router.post('/bookingWithoutService', this.bookingWithoutServiceController.bookingCar);
        // this.router.put('/updateWithoutService', this.bookingWithoutServiceController.bookingUpdate);
        // this.router.put('/updateConfirmWithoutService', this.bookingWithoutServiceController.bookingUpdateConfirm);
    }
}
export default BookingRoute;

