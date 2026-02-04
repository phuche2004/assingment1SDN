import Car from "../models/car.model.js";
import CarDto from "../dto/car.dto.js";
class CarWithoutServiceController {
    getAllCars = async (req, res) => {
        try {
            const cars = await Car.find(req.body);
            const carDto = cars.map(car => new CarDto(car).toPublic());
            res.status(200).json({
                success: true,
                message: 'get all cars thành công',
                data: carDto
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    carFilter = async (req, res) => {
        try {
            const car = await Car.find(req.body);
            if (!car) {
                throw new Error('Car not found');
            }
            const carDto = car.map(car => new CarDto(car).toPublic());
            res.status(200).json({
                success: true,
                message: 'get car by filter thành công',
                data: carDto
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default CarWithoutServiceController;