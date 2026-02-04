import mongoose from "mongoose";

const contract = new mongoose.Schema({
    bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Redundant but useful for queries
    carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },   // Redundant but useful for queries
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    contractDate: { type: Date, default: Date.now },
    totalPrice: { type: Number, required: true },
    status: {
        type: String,
        enum: ['draft', 'active', 'ended', 'cancelled'],
        default: 'draft',
        required: true
    }
}, { versionKey: false });

export default mongoose.model("Contract", contract);
