// File: demo.js
// [cite: 138]

const calculateRentalCost = require('./pricing');
const isBookingOverlap = require('./availability');
const validateBooking = require('./bookingValidator');

// --- Dữ liệu giả lập (Mock Data) ---
const carPricePerDay = 500000; // 500k/ngày
const existingBookings = [
    { startDate: '2026-01-10', endDate: '2026-01-12' }, // Đã có người đặt từ 10 đến 12
    { startDate: '2026-01-20', endDate: '2026-01-22' }
];

// --- Thông tin khách muốn đặt (Test Case) ---
// Trường hợp 1: Hợp lệ
const requestBooking1 = {
    carId: "CAR_123",
    startDate: "2026-01-15",
    endDate: "2026-01-18"
};

// Trường hợp 2: Trùng lịch (trùng với 10-12)
const requestBooking2 = {
    carId: "CAR_123",
    startDate: "2026-01-11",
    endDate: "2026-01-13"
};

// --- Hàm chạy thử ---
function processBooking(request) {
    console.log(`\n--- Processing Booking: ${request.startDate} to ${request.endDate} ---`);

    // 1. Validate dữ liệu 
    const validation = validateBooking(request);
    if (!validation.isValid) {
        console.log(validation.message);
        return;
    }

    // 2. Kiểm tra trùng lịch [cite: 124, 141]
    const isOverlap = isBookingOverlap(request.startDate, request.endDate, existingBookings);
    if (isOverlap) {
        console.log("Result: Booking Failed. Time overlaps with existing booking.");
        return;
    }

    // 3. Tính tiền [cite: 115, 141]
    const pricing = calculateRentalCost(request.startDate, request.endDate, carPricePerDay);

    console.log("Result: Booking Possible.");
    console.log(`Duration: ${pricing.days} days`);
    console.log(`Total Cost: ${pricing.total.toLocaleString()} VND`);
}

// Chạy demo [cite: 139]
processBooking(requestBooking1); // Sẽ thành công
processBooking(requestBooking2); // Sẽ báo trùng