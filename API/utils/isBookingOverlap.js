import bookingModel from "../models/booking.model.js";

/**
 * Check if a booking overlaps with existing bookings for a specific car
 * @param {string} startDate - Start date of the new booking
 * @param {string} endDate - End date of the new booking
 * @param {string} carId - ID of the car being booked
 * @returns {Promise<boolean>} True if there's an overlap, false otherwise
 */
async function isBookingOverlap(startDate, endDate, carId) {
    const newStart = new Date(startDate);
    const newEnd = new Date(endDate);

    // Find all bookings for this car
    const existingBookings = await bookingModel.find({
        carId: carId,
        status: { $ne: 'cancelled' } // Exclude cancelled bookings
    });

    // Check if any existing booking overlaps with the new booking
    for (const booking of existingBookings) {
        const existingStart = new Date(booking.startDate);
        const existingEnd = new Date(booking.endDate);

        // Check for overlap:
        // Overlap occurs if new booking starts before existing ends
        // AND new booking ends after existing starts
        if (newStart < existingEnd && newEnd > existingStart) {
            return true; // Found an overlap
        }
    }

    return false; // No overlap found
}

export default isBookingOverlap;
