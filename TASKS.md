# DANH SÁCH CÔNG VIỆC (TASKS) - KIDLEARN VN (PHASE 1: MVP)

Dựa trên tài liệu `RD.md`, `BD.md`, và `TECH.md`, dưới đây là danh sách các công việc cần thực hiện để hoàn thành Phase 1 MVP của dự án.

## 1. Khởi tạo dự án & Cấu hình (Setup & Configuration)
- [x] Khởi tạo dự án Next.js với TypeScript và Tailwind CSS (`npx create-next-app@latest`).
- [x] Cài đặt các thư viện cần thiết: `framer-motion`, `zustand`, `@supabase/supabase-js`, và thư viện icon (ví dụ: `lucide-react`).
- [x] Thiết lập dự án Supabase và lấy các thông số kết nối (URL, Anon Key).
- [x] Cấu hình biến môi trường (`.env.local`) cho Supabase.
- [x] Tạo file cấu hình Supabase Client trong Next.js.
- [x] Chuẩn bị thư mục chứa tài nguyên âm thanh và hình ảnh mẫu (Assets).

## 2. Cơ sở dữ liệu & API (Database & API Routes)
- [x] Thiết lập Docker Compose để chạy local (Postgres, Backend, Frontend).
- [x] Tạo bảng `Themes` (Đã có trong init.sql cho local).
- [x] Tạo bảng `Items` (Đã có trong init.sql cho local).
- [x] Tạo bảng `GameSessions` / `Sessions` (Đã có trong init.sql cho local).
- [ ] **Upload tài nguyên mẫu (ảnh SVG/WebP, âm thanh mp3)**
  - [x] **[ÂM THANH]** Chuẩn bị & đặt 4 file âm thanh hiệu ứng vào `public/assets/audio/`:
    - [x] `click.mp3` — tiếng click khi bấm nút
    - [x] `correct.mp3` — tiếng "ting" khi trả lời đúng
    - [x] `wrong.mp3` — tiếng "oops" khi trả lời sai
    - [x] `win.mp3` — tiếng chúc mừng khi hoàn thành game
  - [x] **[HÌNH ẢNH - Chủ đề Con vật 🐱]** Chuẩn bị 6 ảnh (SVG/WebP) vào `public/assets/images/animals/`:
    - [x] `cat.svg`, `dog.svg`, `bear.svg`, `rabbit.svg`, `fox.svg`, `lion.svg`
  - [x] **[HÌNH ẢNH - Chủ đề Trái cây 🍎]** Chuẩn bị 6 ảnh vào `public/assets/images/fruits/`:
    - [x] `apple.svg`, `banana.svg`, `orange.svg`, `grape.svg`, `watermelon.svg`, `strawberry.svg`
  - [x] **[HÌNH ẢNH - Chủ đề Gia đình 👨‍👩‍👧‍👦]** Chuẩn bị 6 ảnh vào `public/assets/images/family/`:
    - [x] `dad.svg`, `mom.svg`, `child.svg`, `grandpa.svg`, `grandma.svg`, `baby.svg`
  - [x] **[HÌNH ẢNH - Chủ đề Ngôn ngữ 🅰️]** Chuẩn bị 6 ảnh minh hoạ chữ cái vào `public/assets/images/language/`:
    - [x] `a.svg`, `b.svg`, `c.svg`, `d.svg`, `e.svg`, `f.svg`
  - [x] **[DATABASE]** Seed dữ liệu thực vào bảng `Items` (tên, đường dẫn ảnh, đường dẫn audio) cho cả 4 chủ đề (Đã xong cho Local).
  - [x] **[FRONTEND]** Thay thế `MOCK_ITEMS` trong `MemoryMatch.tsx` và `MatchingGame.tsx` bằng dữ liệu thực từ API `GET /api/items?theme_id=...`.
- [x] Thêm dữ liệu mẫu (Seeding) - Đã có mẫu Themes.
- [x] Viết API Route: `GET /api/themes`.
- [x] Viết API Route: `GET /api/items?theme_id=...`.
- [x] Viết API Route: `POST /api/sessions`.
- [x] Viết API Route: `GET /api/sessions`.

## 3. Quản lý trạng thái (State Management với Zustand)
- [x] Tạo `useAppStore` để quản lý trạng thái global: âm thanh nền (bật/tắt), nhạc nền.
- [x] Tạo `useGameStore` để quản lý luồng chơi: `user_name`, `theme_id` đang chọn, `game_type` đang chơi.
- [x] Tạo state cho game session: thời gian bắt đầu, thời gian kết thúc, điểm số, trạng thái các thẻ bài/item đang tương tác.

## 4. Xây dựng Components UI (Frontend Components)
- [x] Tạo component `AppLayout`: Layout chính bao gồm nút bật/tắt âm thanh toàn cục.
- [x] Tạo component `WelcomeScreen`: Giao diện nhập tên bé và nút "Bắt đầu".
- [x] Tạo component `ThemeSelector`: Giao diện danh sách các chủ đề (hiển thị dạng Grid) và chọn trò chơi.
- [x] Tạo component `GameContainer`: Wrapper chứa khung trò chơi, nút back, hiển thị thời gian/điểm số.
- [x] Tạo component `ResultModal`: Popup chúc mừng khi hoàn thành game (hiệu ứng pháo hoa, hiển thị điểm/thời gian, nút "Chơi lại", "Về trang chủ").
- [x] Tạo component `DashboardTable`: Giao diện quản lý/theo dõi lượt chơi dành cho phụ huynh/admin.

## 5. Logic trò chơi (Game Logic Implementation)
### 5.1. Trò chơi Lật thẻ (Memory Match)
- [x] Viết logic lấy ngẫu nhiên items, nhân đôi và xáo trộn (Shuffle) để tạo bàn chơi (2x2 hoặc 2x3).
- [x] Tạo component `Card`: Tích hợp Framer Motion để làm hiệu ứng lật thẻ mượt mà.
- [x] Viết logic xử lý khi chọn thẻ: 
  - [x] Kiểm tra 2 thẻ có khớp nhau không (`isMatched`).
  - [x] Phát âm thanh phản hồi (Click, Correct, Wrong) - *Ghi chú: Logic đã có, sẵn sàng tích hợp Audio file*.
- [x] Cập nhật trạng thái chiến thắng khi tất cả thẻ đều được lật và hiển thị `ResultModal`.

### 5.2. Trò chơi Nối hình với chữ (Matching Game)
- [x] Viết logic chia danh sách item thành 2 cột độc lập (Hình ảnh và Chữ) và xáo trộn vị trí 2 cột.
- [x] Tạo các component `DraggableItem` / `MatchItem` có khả năng tương tác click hoặc kéo thả (Sử dụng Click-to-match để tối ưu trải nghiệm).
- [x] Viết logic kiểm tra kết nối:
  - [x] So sánh `item_id` của hình và chữ.
  - [x] Phát âm thanh đọc tên (voice-over) hoặc tiếng kêu con vật khi ghép đúng - *Ghi chú: Sẵn sàng tích hợp Audio file*.
- [x] Cập nhật trạng thái chiến thắng khi tất cả các cặp được nối thành công và hiển thị `ResultModal`.

## 6. Tích hợp hiệu ứng & Trải nghiệm (UX/Polish)
- [x] Tích hợp hiệu ứng âm thanh (Sound Effects): click button, tiếng ting (đúng), tiếng oops (sai).
- [x] Cải thiện hiệu ứng chuyển động với Framer Motion cho các component (Fade in màn hình, Bounce cho nút bấm).
- [x] Tối ưu hóa giao diện Responsive: Đảm bảo hiển thị đẹp và dễ bấm trên màn hình Tablet (iPad) và Mobile.
- [x] Ngăn chặn việc click liên tục (spam click) gây lỗi logic game (đặc biệt trong game Lật thẻ).

## 7. Kiểm thử & Hoàn thiện (Testing & Deployment)
- [x] Chạy luồng end-to-end: Nhập tên -> Chọn chủ đề -> Chơi game lật thẻ -> Lưu kết quả -> Xem Dashboard.
- [x] Chạy luồng end-to-end: Nhập tên -> Chọn chủ đề -> Chơi game nối chữ -> Lưu kết quả -> Xem Dashboard.
- [x] Kiểm tra lỗi hiển thị trên trình duyệt Safari và Chrome.
- [x] Triển khai ứng dụng lên các nền tảng thay thế (VD: Render, Netlify, hoặc Railway).

## 8. Quản lý phiên chơi (Session Management)

### 8.1. Lưu kết quả sau mỗi ván chơi
- [ ] **[AUTO-SAVE]** Tự động gọi `saveGameSession` khi `gameState` chuyển sang `finished` trong `ResultModal.tsx`.
  - [ ] Lấy `userName`, `selectedThemeId`, `selectedGameType`, `score`, `duration` từ `useGameStore`.
  - [ ] Gọi API `POST /api/sessions` (hoặc mock nếu đang ở local mode).
  - [ ] Hiển thị trạng thái "Đang lưu..." và "Đã lưu!" sau khi save thành công.
  - [ ] Xử lý lỗi khi save thất bại (không block UX, chỉ log hoặc hiện toast nhỏ).

### 8.2. Dashboard - Hiển thị dữ liệu thực
- [ ] **[FETCH SESSIONS]** Cập nhật `DashboardTable.tsx` để gọi `fetchSessions()` từ API thay vì dùng `MOCK_SESSIONS`.
  - [ ] Thêm loading state (spinner) khi đang tải dữ liệu.
  - [ ] Hiển thị thông báo "Chưa có lượt chơi nào" khi danh sách rỗng.
  - [ ] Cập nhật "Tổng số lượt chơi" bằng số thực từ API (`sessions.length`).
- [ ] **[DISPLAY]** Hiển thị tên chủ đề đẹp hơn (thay `con-vat` bằng `Con vật`) trong bảng Dashboard.
- [ ] **[DISPLAY]** Hiển thị tên trò chơi tiếng Việt (thay `memory_match` bằng `Lật thẻ`, `matching_game` bằng `Nối hình`).

### 8.3. Mock mode cho Session
- [ ] **[MOCK]** Cập nhật `api.ts`: Mock `fetchSessions()` trả về vài session mẫu thay vì mảng rỗng khi `USE_MOCK=true` (để có thể kiểm tra giao diện Dashboard offline).
- [ ] **[MOCK]** Cập nhật `api.ts`: Mock `saveGameSession()` lưu tạm vào `localStorage` khi `USE_MOCK=true` để Dashboard có thể đọc lại.
