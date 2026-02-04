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