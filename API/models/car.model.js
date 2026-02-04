import mongoose from "mongoose";

const car = new mongoose.Schema({
    ownerId: { type: String, required: true },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    images: { type: [String] },
    licensePlate: { type: String, required: true },
    pricePerDay: { type: Number, required: true },
    status: {
        type: String,
        enum: ['available', 'rented', 'maintenance', 'unavailable'],
        default: 'available',
        required: true
    },
    location: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
}, { versionKey: false });

export default mongoose.model("Car", car);