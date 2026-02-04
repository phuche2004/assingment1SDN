import { Router } from "express";
import UserController from "../controller/user.controller.js";
import AuthMiddleware from "../middleware/auth.middleware.js";
class UserRoute {
    router = Router();
    userController = new UserController();
    authMiddleware = new AuthMiddleware();
    constructor() {
        this.router.get("/:id/booking", this.userController.getUserBooking);
        this.router.get("/login", this.authMiddleware.redirectIfAuthenticated, (req, res) => res.render("login.ejs"));
        this.router.get("/register", this.authMiddleware.redirectIfAuthenticated, (req, res) => res.render("register.ejs"));
        this.router.post("/register", this.userController.register);
        this.router.post("/login", this.userController.login);
        this.router.get("/profile", this.authMiddleware.verifyToken, this.userController.renderProfile);
        this.router.get("/logout", this.userController.logout);
    }

}
export default UserRoute;