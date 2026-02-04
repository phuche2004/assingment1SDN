import CarService from "../service/car.service.js";
import BookingService from "../service/booking.service.js";
class CarController {
    carService = new CarService();

    getAllCars = async (req, res) => {
        try {
            const carDtos = await this.carService.getAllCars();
            res.status(200).json({
                success: true,
                message: 'get all cars thành công',
                data: carDtos
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    carFilter = async (req, res) => {
        try {
            const carDtos = await this.carService.carFilter(req.body);
            res.status(200).json({
                success: true,
                message: 'get car by filter thành công',
                data: carDtos
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    getMyCars = async (req, res) => {
        try {
            const cars = await this.carService.getMyCars(req.user.id);
            const bookingService = new BookingService();
            const bookings = await bookingService.getBookingByOwnerId(req.user.id);

            res.render('owner/my-cars', { cars, bookings, title: 'My Cars & Bookings' });
        } catch (error) {
            console.error(error);
            // If error (e.g. no cars found or owner has no bookings), we still render with what we have or empty
            res.render('owner/my-cars', { cars: [], bookings: [], title: 'My Cars', error: error.message });
        }
    }

    renderCarList = async (req, res) => {
        try {
            const cars = await this.carService.getAllCars();
            res.render('cars/list', { cars, title: 'Available Cars' });
        } catch (error) {
            console.error(error);
            res.render('404', { title: 'Error Loading Cars' });
        }
    }

    renderCarDetail = async (req, res) => {
        try {
            const car = await this.carService.getCarById(req.params.id);
            res.render('cars/detail', { car, title: car.name });
        } catch (error) {
            console.error(error);
            res.render('404', { title: 'Car Not Found' });
        }
    }
}
export default CarController;