# TÀI LIỆU YÊU CẦU SẢN PHẨM (PRD) - KIDLEARN VN (PHASE 1: MVP)

## 1. Tổng quan dự án
* **Tên dự án:** KidLearn VN (Tên tạm thời).
* **Mục tiêu:** Tạo ra một nền tảng web app học tập tương tác đơn giản, giúp trẻ em Việt Nam (1-5 tuổi) làm quen với thế giới xung quanh thông qua trò chơi.
* **Nền tảng:** Web Responsive (Tối ưu cho trình duyệt máy tính và máy tính bảng).

## 2. Đối tượng người dùng & Trải nghiệm (UX)
* **Đối tượng:** Trẻ em 1-5 tuổi (người chơi chính) và Phụ huynh (người khởi tạo session).
* **Phong cách thiết kế:** * Nút bấm lớn, hạn chế chữ viết.
    * Màu sắc rực rỡ, độ tương phản cao.
    * Sử dụng âm thanh (voice-over) để hướng dẫn thay vì đọc văn bản.



---

## 3. Yêu cầu chức năng (Functional Requirements)

### 3.1. Hệ thống trò chơi (Core Games)
| Tính năng | Mô tả chi tiết | Ghi chú MVP |
| :--- | :--- | :--- |
| **Lật thẻ (Memory Match)** | Trẻ lật các thẻ bài để tìm cặp hình ảnh giống nhau. | Cấp độ: 2x2 (Dễ), 2x3 (Trung bình). |
| **Nối hình với chữ** | Kéo thả hoặc click vào hình ảnh để nối với từ vựng tương ứng (Tiếng Việt/Tiếng Anh). | Hiệu ứng âm thanh khi nối đúng/sai. |

### 3.2. Quản lý chủ đề (Content Themes)
Hệ thống cần phân loại dữ liệu theo các chủ đề sau:
1.  **Động vật:** Con vật hoang dã, Gia súc (bò, gà, lợn...).
2.  **Gia đình:** Ông bà, bố mẹ, anh chị em.
3.  **Ngôn ngữ:** Tiếng Anh siêu cơ bản (Red, Blue, One, Two) & Tiếng Việt (A, Ă, Â).
4.  **Ăn uống:** Đồ ăn (bánh, cơm) & Hoa quả (cam, táo, chuối).

### 3.3. Luồng người dùng & Định danh (User Flow & Session)
* **Authentication:** **Không có** hệ thống đăng nhập/đăng ký (Phase 1).
* **Vào chơi:** 1.  Màn hình Welcome -> Nhập "Tên bé" (Cho phép trùng lặp).
    2.  Chọn chủ đề (Theme).
    3.  Chọn trò chơi.
* **Kết thúc:** Hiển thị màn hình chúc mừng với số điểm/thời gian hoàn thành.

---

## 4. Yêu cầu kỹ thuật & Dữ liệu (Technical Requirements)

### 4.1. Cơ sở dữ liệu (Database Schema)
Lưu trữ theo từng lượt chơi để phục vụ Dashboard:
* **Bảng `Sessions`:**
    * `session_id` (PK)
    * `user_name` (String, không cần unique)
    * `theme_id` (Chủ đề đã chọn)
    * `game_type` (Lật thẻ/Nối hình)
    * `score` (Số lần lật/Điểm số)
    * `completion_time` (Thời gian hoàn thành)
    * `created_at` (Timestamp)

### 4.2. Dashboard (Admin/Parent View)
* Một trang đơn giản hiển thị danh sách tất cả lượt chơi gần đây.
* Bộ lọc theo `user_name` để phụ huynh có thể theo dõi tiến trình của con mình.



---

## 5. Kế hoạch phát triển (Roadmap)

### Phase 1: MVP Web App (Hiện tại)
* Tập trung vào tính ổn định trên trình duyệt Chrome/Safari.
* Hoàn thiện bộ Asset (hình ảnh, âm thanh) cho các chủ đề cơ bản.
* Xây dựng logic trò chơi lật thẻ và nối hình đơn giản.

### Phase 2: iPad & Expansion
* **Native App:** Phát triển ứng dụng iPad (tận dụng tính năng vuốt chạm mượt mà hơn).
* **Authentication:** Thêm đăng nhập bằng Google/Apple ID để đồng bộ dữ liệu giữa các thiết bị.
* **Tính năng mới:** * Tô màu online.
    * Hệ thống phần thưởng (Sticker ảo).
    * Báo cáo chi tiết kỹ năng (Ngôn ngữ, Trí nhớ, Logic) cho phụ huynh.

---

## 6. Lưu ý về nội dung cho trẻ em
* **Âm thanh:** Mỗi khi bé chạm vào một con vật, cần có tiếng kêu của con vật đó hoặc giọng đọc tên con vật (Ví dụ: "Con mèo" - "Meo meo").
* **Phản hồi:** Tránh dùng âm thanh tiêu cực khi trẻ làm sai. Thay bằng âm thanh nhẹ nhàng khuyến khích trẻ thử lại.