class CarResponseDto {
    constructor(car) {
        this.id = car._id?.toString() || car.id;
        this.ownerId = car.ownerId;
        this.brand = car.brand;
        this.model = car.model;
        this.licensePlate = car.licensePlate;
        this.pricePerDay = car.pricePerDay;
        this.status = car.status;
        this.location = car.location;
        this.createdAt = car.createdAt;
        this.updatedAt = car.updatedAt;
        this.images = car.images || []; // Default to empty array if undefined
    }
    // Return object without sensitive information (if needed)
    toPublic() {
        return {
            _id: this.id, // Providing _id for compatibility with view
            id: this.id,
            ownerId: this.ownerId,
            brand: this.brand,
            model: this.model,
            name: `${this.brand} ${this.model}`, // Composite name
            pricePerDay: this.pricePerDay,
            status: this.status,
            location: this.location,
            images: this.images // Assuming images exist on the car object but weren't in DTO constructor?
        };
    }
}
export default CarResponseDto;
