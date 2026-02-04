// File: pricing.js

/**
 * Tính tiền thuê xe dựa trên ngày bắt đầu, kết thúc và giá theo ngày.
 * [cite: 115, 118, 119]
 */
function calculateRentalCost(startDate, endDate, pricePerDay) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Tính số milliseconds chênh lệch
    const diffTime = end - start;

    // Chuyển đổi sang số ngày (1 ngày = 1000ms * 60s * 60m * 24h)
    // Dùng Math.ceil để tính tròn ngày nếu có lẻ giờ
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
        return 0; // Trả về 0 nếu ngày không hợp lệ (logic xử lý lỗi sẽ ở file validator)
    }

    const totalCost = diffDays * pricePerDay;

    return {
        days: diffDays,
        total: totalCost
    };
}

module.exports = calculateRentalCost;