Quy trình đặt xe (Booking Process)
1. Khách hàng xem danh sách xe: Khách hàng tìm kiếm xe dựa trên địa điểm và ngày mong muốn. 2. Chọn thông tin thuê: Khách hàng chọn một xe cụ thể, nhập ngày bắt đầu (start date) và ngày kết thúc (end date). 3. Hệ thống kiểm tra tính hợp lệ: * Hệ thống kiểm tra xem xe có trống trong khoảng thời gian đó không (Availability Check). * Hệ thống kiểm tra người dùng đã đăng nhập chưa. 4. Tính toán chi phí: Hệ thống tự động tính tổng tiền dựa trên đơn giá và số ngày thuê, sau đó hiển thị cho khách hàng. 5. Tạo Booking: Nếu khách hàng xác nhận, hệ thống tạo một bản ghi booking với trạng thái "Pending" hoặc "Confirmed".





Các trường hợp lỗi (Exceptions): * Trùng lịch (Overlap): Nếu xe đã được người khác đặt trong khoảng thời gian chọn, hệ thống báo lỗi và không cho phép đặt. * Chưa đăng nhập: Nếu người dùng chưa xác thực, hệ thống yêu cầu đăng nhập trước khi tạo booking. * Ngày không hợp lệ: Ngày trả xe nhỏ hơn ngày nhận xe.