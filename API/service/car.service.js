import CarDto from "../dto/car.dto.js";
import Car from "../models/car.model.js";

class CarService {
    getAllCars = async () => {
        try {
            const cars = await Car.find();
            const carDto = cars.map(car => new CarDto(car).toPublic());
            return carDto;
        } catch (error) {
            throw error;
        }
    }

    getCarById = async (id) => {
        try {
            const car = await Car.findById(id);
            if (!car) {
                throw new Error('Car not found');
            }
            const carDto = new CarDto(car).toPublic();
            return carDto;
        } catch (error) {
            throw error;
        }
    }

    carFilter = async (query) => {
        try {
            const cars = await Car.find(query);
            const carDto = cars.map(car => new CarDto(car).toPublic());
            return carDto;
        } catch (error) {
            throw error;
        }
    }
    getMyCars = async (userId) => {
        try {
            const cars = await Car.find({ ownerId: userId });
            const carDto = cars.map(car => new CarDto(car).toPublic());
            return carDto;
        } catch (error) {
            throw error;
        }
    }
}

export default CarService;
