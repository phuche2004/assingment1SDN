// File: availability.js

/**
 * Kiểm tra xem lịch đặt mới có trùng với danh sách lịch đã có không.
 * [cite: 124, 126]
 * * @param {string} newStart - Ngày bắt đầu muốn đặt
 * @param {string} newEnd - Ngày kết thúc muốn đặt
 * @param {Array} existingBookings - Danh sách các booking đã có của xe đó
 * @returns {boolean} - true nếu bị trùng, false nếu không trùng [cite: 127, 128, 129]
 */
function isBookingOverlap(newStart, newEnd, existingBookings) {
    const start = new Date(newStart);
    const end = new Date(newEnd);

    for (let booking of existingBookings) {
        const bookedStart = new Date(booking.startDate);
        const bookedEnd = new Date(booking.endDate);

        // Logic trùng lịch:
        // (Ngày bắt đầu mới <= Ngày kết thúc cũ) AND (Ngày kết thúc mới >= Ngày bắt đầu cũ)
        // [cite: 40, 50]
        if (start <= bookedEnd && end >= bookedStart) {
            return true; // Có trùng
        }
    }

    return false; // Không trùng
}

module.exports = isBookingOverlap;