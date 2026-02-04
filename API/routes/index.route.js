import BookingRoute from "./booking.route.js";
import CarRoute from "./car.route.js";
import UserRoute from "./user.route.js";
import AdminRoute from "./admin.route.js";
function indexRoute(app) {
    const version = '/api/v1';

    app.get('/', (req, res) => {
        res.render('index.ejs');
    });

    const carRoute = new CarRoute();
    const bookingRoute = new BookingRoute();
    const userRoute = new UserRoute();
    const adminRoute = new AdminRoute();

    app.use(version + '/cars', carRoute.router);
    app.use(version + '/booking', bookingRoute.router);
    app.use(version + '/user', userRoute.router);
    app.use(version + '/admin', adminRoute.router);
}
export default indexRoute;