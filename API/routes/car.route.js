import { Router } from "express";
import CarController from "../controller/car.controller.js";
import CarWithoutServiceController from "../controller/carWithoutService.controller.js";
import AuthMiddleware from "../middleware/auth.middleware.js";

class CarRoute {
    router = Router();
    carController = new CarController();
    carWithoutServiceController = new CarWithoutServiceController();
    authMiddleware = new AuthMiddleware();

    constructor() {
        this.router.get('/', this.authMiddleware.verifyToken, this.carController.getAllCars);
        this.router.post('/filter', this.authMiddleware.verifyToken, this.carController.carFilter);
        this.router.get('/myCars', this.authMiddleware.verifyToken, this.authMiddleware.verifyRole(['owner']), this.carController.getMyCars);
        this.router.get('/list', this.carController.renderCarList);
        this.router.get('/:id', this.carController.renderCarDetail);


        // this.router.get('/withoutService', this.carWithoutServiceController.getAllCars);
        // this.router.post('/filterWithoutService', this.carWithoutServiceController.carFilter);
    }

}

export default CarRoute;
