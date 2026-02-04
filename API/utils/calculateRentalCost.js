/**
 * Calculate the total rental cost based on start date, end date, and price per day
 * @param {string} startDate - Start date in ISO format (YYYY-MM-DD)
 * @param {string} endDate - End date in ISO format (YYYY-MM-DD)
 * @param {number} pricePerDay - Price per day for the car rental
 * @returns {number} Total rental cost
 */
function calculateRentalCost(startDate, endDate, pricePerDay) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Calculate the difference in milliseconds
    const diffTime = Math.abs(end - start);

    // Convert milliseconds to days
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Calculate total cost
    const totalCost = diffDays * pricePerDay;

    return totalCost;
}

export default calculateRentalCost;
