class BookingResponseDto {
    userId;
    carId;
    startDate;
    endDate;
    totalPrice;
    status;
    // ownerId;
    // ownerName;
    constructor(booking) {
        this.id = booking._id;
        this.userId = booking.userId;
        this.carId = booking.carId;
        this.startDate = booking.startDate;
        this.endDate = booking.endDate;
        this.totalPrice = booking.totalPrice;
        this.status = booking.status;
        // this.ownerId = booking.carId.ownerId;
        // this.ownerName = booking.userId.name;
    }
}
export default BookingResponseDto;
