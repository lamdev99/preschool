## 1. Kiến trúc dữ liệu (Data Schema)

Để đáp ứng yêu cầu lưu Dashboard theo lượt chơi và cho phép trùng tên, chúng ta sẽ thiết kế theo cấu trúc phẳng, đơn giản:

### 1.1. Bảng `Themes` (Danh mục chủ đề)
Quản lý các chủ đề như Con vật, Gia đình, Đồ ăn...
* **`id`**: UUID/Auto increment.
* **`slug`**: Chuỗi định danh (vd: `con-vat`, `trai-cay`).
* **`title_vn`**: Tên hiển thị tiếng Việt.
* **`title_en`**: Tên hiển thị tiếng Anh.
* **`thumbnail`**: Ảnh đại diện của chủ đề.

### 1.2. Bảng `Items` (Dữ liệu chi tiết)
Lưu trữ các đối tượng cụ thể trong từng chủ đề.
* **`id`**: ID duy nhất.
* **`theme_id`**: Liên kết với bảng Themes.
* **`name_vn`**: Tên tiếng Việt (vd: "Con Mèo").
* **`name_en`**: Tên tiếng Anh (vd: "Cat").
* **`image_url`**: Đường dẫn ảnh (Vector hoặc PNG tách nền).
* **`audio_vn_url`**: File âm thanh đọc tên tiếng Việt.
* **`audio_en_url`**: File âm thanh đọc tên tiếng Anh.
* **`sound_effect_url`**: Tiếng kêu thực tế (tiếng mèo kêu).

### 1.3. Bảng `GameSessions` (Kết quả lượt chơi)
Lưu trữ dữ liệu cho Dashboard.
* **`id`**: ID lượt chơi.
* **`user_name`**: Tên bé nhập vào (Allow duplicate).
* **`game_type`**: `memory_match` hoặc `drag_drop`.
* **`theme_id`**: Chủ đề bé đã chơi.
* **`score`**: Số điểm đạt được.
* **`duration`**: Thời gian hoàn thành (tính bằng giây).
* **`created_at`**: Ngày giờ chơi.

---

## 2. Logic trò chơi (Game Logic Design)

### 2.1. Trò chơi Lật thẻ (Memory Match)
* **Input:** Chọn 1 `theme_id`. Hệ thống lấy ngẫu nhiên **n** items từ bảng `Items`.
* **Logic:**
    1.  Nhân đôi số items để tạo cặp (vd: 3 items -> 6 thẻ).
    2.  **Shuffle:** Xáo trộn vị trí các thẻ.
    3.  **State Management:**
        * `isFlipped`: Trạng thái thẻ đang mở.
        * `isMatched`: Trạng thái thẻ đã tìm đúng cặp (ẩn đi hoặc làm mờ).
    4.  **Điều kiện thắng:** Tất cả các thẻ đều ở trạng thái `isMatched`.

### 2.2. Trò chơi Nối hình với chữ (Matching Game)
* **Input:** Chọn 1 `theme_id`. Lấy ra danh sách items.
* **Giao diện:** Chia làm 2 cột. Cột trái là **Hình ảnh**, cột phải là **Tên chữ**.
* **Logic:**
    1.  Xáo trộn thứ tự 2 cột khác nhau để không bị đối xứng trực tiếp.
    2.  Người chơi chọn 1 hình -> chọn 1 chữ (hoặc kéo thả).
    3.  **Validation:** Nếu `item_id` của hình khớp với `item_id` của chữ -> Thành công (phát âm thanh đọc tên).
    4.  **Điều kiện thắng:** Hoàn thành nối tất cả các cặp có trên màn hình.

---

## 3. Cấu trúc Component Web App (Frontend)

Dưới đây là sơ đồ phân rã component cơ bản:

* **`AppLayout`**: Chứa nền nhạc, nút bật/tắt âm thanh toàn cục.
* **`WelcomeScreen`**: Input `user_name`, nút "Bắt đầu".
* **`ThemeSelector`**: Hiển thị danh sách các chủ đề (Grid view).
* **`GameContainer`**: Bộ khung chứa logic chung của trò chơi.
* **`Card` / `DraggableItem`**: Các đơn vị hiển thị hình ảnh/chữ.
* **`ResultModal`**: Hiện ra khi thắng cuộc (Hiệu ứng pháo hoa, nút "Chơi lại", nút "Về trang chủ").
* **`DashboardTable`**: Trang riêng dành cho quản lý lượt chơi.

---

## 4. Quản lý tài nguyên (Assets Management)

Đối với trẻ em mầm non, tài nguyên là phần quan trọng nhất của Basic Design:

| Loại tài nguyên | Quy chuẩn |
| :--- | :--- |
| **Hình ảnh** | Ưu tiên định dạng `.svg` hoặc `.webp` để load nhanh, không bể nét trên iPad (Phase 2). |
| **Âm thanh** | Định dạng `.mp3` hoặc `.ogg`, dung lượng nhỏ. |
| **Feedback** | Cần ít nhất 3 loại âm thanh: *Click*, *Chính xác (Ting!)*, và *Sai (Oops - nhẹ nhàng)*. |

---

## 5. API Endpoints (Dành cho Dev)

Vì Phase 1 không có Authen, các API sẽ rất thẳng:
1.  `GET /api/themes`: Lấy danh sách chủ đề.
2.  `GET /api/items?theme_id=...`: Lấy danh sách item theo chủ đề.
3.  `POST /api/sessions`: Gửi kết quả lượt chơi lên DB.
4.  `GET /api/sessions`: Lấy danh sách lượt chơi hiển thị lên Dashboard.
