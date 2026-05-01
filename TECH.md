## 1. Frontend: Chú trọng tính tương tác (Highly Interactive)
Vì đối tượng là trẻ em 1-5 tuổi, trải nghiệm vuốt chạm, hiệu ứng chuyển động và âm thanh là ưu tiên hàng đầu.

* **Framework:** **Next.js (React)**
    * *Lý do:* Phổ biến tại Việt Nam, cộng đồng lớn, hỗ trợ tốt cho SEO (nếu sau này cần), và tích hợp sẵn API Routes giúp tối giản hóa phần Backend cho MVP.
* **Styling:** **Tailwind CSS**
    * *Lý do:* Phát triển UI cực nhanh, dễ dàng tùy chỉnh các nút bấm lớn và layout linh hoạt cho nhiều kích cỡ màn hình.
* **Animation (Quan trọng):** **Framer Motion**
    * *Lý do:* Đây là "vũ khí bí mật" để tạo các hiệu ứng lật thẻ, kéo thả mượt mà và các hiệu ứng chúc mừng (pháo hoa, bounce) mà trẻ em rất thích.
* **State Management:** **Zustand**
    * *Lý do:* Cực kỳ nhẹ, dễ học hơn Redux, phù hợp để quản lý trạng thái trò chơi (ví dụ: số thẻ đã lật, thời gian đang chạy).

---

## 2. Backend & Database: Đơn giản và Linh hoạt
Với yêu cầu "No Auth" và lưu Dashboard theo lượt chơi, chúng ta cần một giải pháp xử lý dữ liệu nhanh gọn.

* **Backend:** **Next.js API Routes**
    * *Lý do:* Không cần thuê server riêng cho Backend. Bạn có thể viết code xử lý logic ngay trong project Next.js.
* **Database:** **Supabase (PostgreSQL)**
    * *Lý do:* * Cung cấp Database SQL mạnh mẽ để làm Dashboard.
        * Có sẵn **Supabase Storage** để lưu trữ hình ảnh con vật, file âm thanh (mp3) vô cùng tiện lợi.
        * Hỗ trợ sẵn cơ chế Real-time (nếu sau này muốn phụ huynh xem con chơi theo thời gian thực).
* **Alternative (Nếu muốn dùng Python):** **FastAPI**
    * *Lý do:* Nếu bạn đã quen thuộc với Python, FastAPI là lựa chọn tuyệt vời cho hiệu suất cao và cực kỳ dễ code cho các ứng dụng nhỏ.

---

## 3. Quản lý Tài nguyên (Media Assets)
Ứng dụng cho trẻ em phụ thuộc 80% vào hình ảnh và âm thanh.

* **Image Hosting:** Lưu trữ trực tiếp trên **Supabase Storage** hoặc **Cloudinary** (Cloudinary hỗ trợ tự động resize ảnh để load nhanh trên web).
* **Icons/Illustrations:** Sử dụng định dạng **SVG** hoặc **Lottie Files** (cho các chuyển động vector nhỏ) để đảm bảo hình ảnh không bị vỡ khi phóng to trên iPad.

---

## 4. Lộ trình lên iPad (Phase 2)
Để tiết kiệm chi phí và không phải viết lại toàn bộ code khi lên iPad, bạn có 2 hướng:

* **Hướng 1 (Tối ưu nhất): Capacitor (Ionic)**
    * *Cách làm:* "Đóng gói" toàn bộ Web App đã viết ở Phase 1 thành một ứng dụng Native chạy trên iPad.
    * *Ưu điểm:* Giữ nguyên 99% code hiện có, truy cập được các tính năng của iPad (như chế độ offline, thông báo đẩy).
* **Hướng 2: React Native**
    * *Cách làm:* Viết lại một phần UI bằng React Native.
    * *Ưu điểm:* Hiệu suất cực cao, trải nghiệm "xịn" nhất trên máy tính bảng.

---

## Tóm tắt Tech Stack đề xuất (MVP)

| Thành phần | Công nghệ đề xuất |
| :--- | :--- |
| **Ngôn ngữ** | TypeScript (giúp code sạch, ít lỗi) |
| **Frontend** | Next.js + Tailwind CSS + Framer Motion |
| **Database/Storage** | Supabase (PostgreSQL) |
| **Deployment** | Vercel (Miễn phí cho giai đoạn đầu, cực nhanh) |

### Tại sao chọn bộ này?
1.  **Tốc độ:** Bạn có thể có bản demo chạy được chỉ trong 1-2 tuần.
2.  **Chi phí:** Gần như **0 đồng** cho giai đoạn MVP (Vercel và Supabase đều có gói miễn phí rất rộng rãi).
3.  **Khả năng mở rộng:** Dễ dàng thêm hệ thống Login bằng số điện thoại hoặc Google ở Phase 2.