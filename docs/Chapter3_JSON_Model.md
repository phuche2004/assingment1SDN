# Thiết kế dữ liệu JSON (Data Models)

## 1. User
```json
{
  "id": "u_01",
  "name": "Tran Van B",
  "email": "btran@example.com",
  "role": "CUSTOMER", 
  "phone": "0912345678"
}
## 2. Car
```json
{
  "id": "c_99",
  "ownerId": "u_05",
  "brand": "Honda",
  "model": "Civic",
  "licensePlate": "59A-12345",
  "pricePerDay": 800000,
  "status": "AVAILABLE", 
  "location": "Ho Chi Minh"
}
## 3. Booking       
```json
Dưới đây là nội dung chi tiết được định dạng sẵn để bạn copy và lưu thành các file .md (Markdown) và .js (JavaScript) theo yêu cầu của Chapter 1, Chapter 2, và Chapter 3 (Bài 1, 2).

📂 CHAPTER 1: HIỂU BÀI TOÁN & NGHIỆP VỤ
File: Chapter1_Business_Overview.md

(Yêu cầu bài 1: Mô tả hệ thống )


Markdown

# AutoRent Pro - Business Overview

## 1. System Purpose
AutoRent Pro is a centralized online car rental management system designed to connect customers with car owners. It aims to automate core business processes such as vehicle management, booking management, rental pricing calculation, and contract tracking to reduce manual work and improve operational efficiency.

## 2. System Users
The system serves three primary stakeholders:
* **Customers:** Individuals looking to search, book, and rent vehicles for personal or business use.
* **Car Owners:** Individuals or companies providing vehicles for rent, managing schedules, and setting prices.
* **System Administrators:** Personnel responsible for managing users, approving vehicles, and monitoring overall system activities.

## 3. Key Functions
* **For Users:** Register accounts, search for vehicles by date/location, and manage bookings.
* **For Owners:** Register vehicles, set availability schedules, and define pricing.
* **For Admins:** Approve vehicles/owners, monitor bookings, and handle disputes.
* **Core Logic:** Automatic rental cost calculation and overlapping booking prevention.
File: Chapter1_Booking_Process.md

(Yêu cầu bài 2: Mô tả quy trình đặt xe )


Markdown

# Quy trình đặt xe (Booking Process)

## Các bước thực hiện (Happy Path)
1.  **Khách hàng xem danh sách xe:** Khách hàng tìm kiếm xe dựa trên địa điểm và ngày mong muốn.
2.  **Chọn thông tin thuê:** Khách hàng chọn một xe cụ thể, nhập `startDate` (ngày nhận) và `endDate` (ngày trả).
3.  **Hệ thống kiểm tra (Validation):**
    * Kiểm tra xe có `AVAILABLE` trong khoảng thời gian đó không.
    * Kiểm tra người dùng đã đăng nhập chưa.
4.  **Tính toán chi phí:** Hệ thống hiển thị tổng tiền dựa trên đơn giá x số ngày thuê.
5.  **Tạo Booking:** Khách hàng xác nhận, hệ thống tạo booking với trạng thái `PENDING` hoặc `CONFIRMED`.

## Các trường hợp lỗi (Exceptions)
* **Trùng lịch (Booking Conflict):** Nếu xe đã có người đặt trong khoảng thời gian chọn, hệ thống báo lỗi: "Xe không có sẵn trong thời gian này".
* **Chưa đăng nhập (Unauthenticated):** Hệ thống yêu cầu đăng nhập/đăng ký trước khi đặt.
* **Dữ liệu sai:** Ngày trả xe nhỏ hơn hoặc bằng ngày nhận xe.
File: Chapter1_User_Roles.md

(Yêu cầu bài 3: Phân quyền người dùng )


Markdown

# Phân quyền người dùng (User Roles)

| Role | Quyền hạn (Responsibilities) |
| :--- | :--- |
| **Customer** | - Đăng ký, đăng nhập.<br>- Tìm kiếm xe theo bộ lọc.<br>- Tạo booking, hủy booking của chính mình.<br>- Xem lịch sử thuê xe. |
| **Car Owner** | - Đăng ký thông tin xe (Brand, Model, Plate...).<br>- Thiết lập giá thuê (Price/day) và lịch trình.<br>- Cập nhật trạng thái xe.<br>- Xem danh sách booking của xe mình sở hữu. |
| **Administrator** | - Quản lý User (Ban/Unban).<br>- Duyệt (Approve) xe mới đăng ký.<br>- Xem thống kê toàn bộ booking.<br>- Can thiệp xử lý khi có tranh chấp. |
File: Chapter1_Status_Definition.md

(Yêu cầu bài 4: Trạng thái xe và booking )


Markdown

# Định nghĩa trạng thái (Status Definitions)

## 1. Trạng thái Booking (Booking Status)
* **PENDING:** Mới tạo, chờ thanh toán hoặc chờ chủ xe duyệt.
* **CONFIRMED:** Đã được xác nhận (tiền cọc đã đóng hoặc chủ xe đồng ý).
* **ACTIVE:** Khách đang sử dụng xe (đã nhận xe).
* **COMPLETED:** Đã trả xe, hoàn tất giao dịch.
* **CANCELLED:** Đã bị hủy (bởi khách hoặc hệ thống).

## 2. Trạng thái Xe (Car Status)
* **AVAILABLE:** Xe đang rảnh, sẵn sàng cho thuê.
* **RENTED:** Xe đang có khách thuê (ứng với booking ACTIVE).
* **MAINTENANCE:** Xe đang bảo dưỡng, tạm ngưng cho thuê.
* **PENDING_APPROVAL:** Xe mới thêm, chờ Admin duyệt.
📂 CHAPTER 2: LOGIC CỐT LÕI (NODEJS)
(Lưu ý: Các file này có đuôi .js nhưng bạn có thể lưu nội dung dưới đây)

File: pricing.js

(Yêu cầu bài 1: Tính tiền thuê )


JavaScript

function calculateRentalCost(startDate, endDate, pricePerDay) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end - start;
    
    // 1 ngày = 1000ms * 60s * 60m * 24h
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return 0;

    return {
        days: diffDays,
        total: diffDays * pricePerDay
    };
}
module.exports = calculateRentalCost;
File: availability.js

(Yêu cầu bài 2: Kiểm tra trùng lịch )


JavaScript

function isBookingOverlap(newStart, newEnd, existingBookings) {
    const start = new Date(newStart);
    const end = new Date(newEnd);

    for (let booking of existingBookings) {
        const bookedStart = new Date(booking.startDate);
        const bookedEnd = new Date(booking.endDate);

        // Logic trùng: (StartA <= EndB) và (EndA >= StartB)
        if (start <= bookedEnd && end >= bookedStart) {
            return true; // Có trùng
        }
    }
    return false; // Không trùng
}
module.exports = isBookingOverlap;
File: bookingValidator.js

(Yêu cầu bài 3: Validate dữ liệu )


JavaScript

function validateBooking(bookingData) {
    const { startDate, endDate, carId } = bookingData;

    if (!carId) return { isValid: false, message: "Missing carId" };
    
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end <= start) {
        return { isValid: false, message: "EndDate must be after StartDate" };
    }

    return { isValid: true };
}
module.exports = validateBooking;
📂 CHAPTER 3: THIẾT KẾ API
File: Chapter3_API_List.md

(Yêu cầu bài 1: Thiết kế API )


Markdown

# Danh sách API (API List)

## 1. Authentication & Users
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Đăng ký tài khoản mới |
| `POST` | `/api/auth/login` | Đăng nhập hệ thống |
| `GET` | `/api/users/me` | Lấy thông tin profile cá nhân |

## 2. Cars (Quản lý xe)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/cars` | Lấy danh sách xe (có filter location, date) |
| `GET` | `/api/cars/:id` | Xem chi tiết 1 xe |
| `POST` | `/api/cars` | Đăng xe mới (Owner only) |
| `PUT` | `/api/cars/:id` | Cập nhật thông tin xe (Owner/Admin) |

## 3. Bookings (Quản lý đặt xe)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/bookings` | Tạo booking mới |
| `GET` | `/api/bookings` | Xem danh sách booking của user |
| `GET` | `/api/bookings/:id` | Xem chi tiết booking |
File: Chapter3_JSON_Model.md

(Yêu cầu bài 2: Thiết kế JSON )


Markdown

# Thiết kế dữ liệu JSON (Data Models)

## 1. User

{
  "id": "u_01",
  "name": "Tran Van B",
  "email": "btran@example.com",
  "role": "CUSTOMER", 
  "phone": "0912345678"
}
2. Car


{
  "id": "c_99",
  "ownerId": "u_05",
  "brand": "Honda",
  "model": "Civic",
  "licensePlate": "59A-12345",
  "pricePerDay": 800000,
  "status": "AVAILABLE", 
  "location": "Ho Chi Minh"
}
3. Booking


{
  "id": "bk_555",
  "userId": "u_01",
  "carId": "c_99",
  "startDate": "2026-02-10T08:00:00Z",
  "endDate": "2026-02-12T20:00:00Z",
  "totalPrice": 2000000,
  "status": "PENDING"
}