// File: bookingValidator.js

/**
 * Kiểm tra dữ liệu đầu vào của booking
 * 
 */
function validateBooking(bookingData) {
    const { startDate, endDate, carId } = bookingData;

    // Kiểm tra carId không được rỗng
    if (!carId || carId.trim() === "") {
        return {
            isValid: false,
            message: "Error: carId is required."
        };
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    // Kiểm tra ngày kết thúc phải sau ngày bắt đầu
    if (end <= start) {
        return {
            isValid: false,
            message: "Error: endDate must be after startDate."
        };
    }

    return {
        isValid: true,
        message: "Valid booking data."
    };
}

module.exports = validateBooking;