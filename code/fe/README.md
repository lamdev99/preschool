# KidLearn VN Frontend (Next.js)

Chào mừng bạn đến với giao diện người dùng của **KidLearn VN**. Đây là ứng dụng web học tập tương tác dành cho trẻ em từ 1-5 tuổi, được xây dựng với trải nghiệm người dùng cao cấp, màu sắc rực rỡ và hiệu ứng mượt mà.

## ✨ Tính năng nổi bật

*   **Giao diện sống động**: Sử dụng Glassmorphism và màu sắc tươi sáng phù hợp với trẻ nhỏ.
*   **Hiệu ứng mượt mà**: Tích hợp **Framer Motion** cho các chuyển động lật thẻ, kéo thả và chuyển cảnh.
*   **Hỗ trợ đa phương tiện**: Tích hợp âm thanh đọc tên (voice-over) và tiếng kêu thực tế của con vật.
*   **Thiết kế thích ứng (Responsive)**: Tối ưu hoàn hảo cho máy tính bảng (iPad) và máy tính.
*   **Quản lý trạng thái**: Sử dụng **Zustand** để quản lý luồng trò chơi và cài đặt âm thanh toàn cục.

## 🛠️ Công nghệ sử dụng

*   **Framework**: Next.js 15+ (App Router)
*   **Styling**: Tailwind CSS
*   **Animation**: Framer Motion
*   **Icons**: Lucide React
*   **State Management**: Zustand
*   **API Communication**: Fetch API / Supabase JS Client

## 🚀 Hướng dẫn chạy local

1.  **Cài đặt dependencies:**
    ```bash
    npm install
    ```
2.  **Cấu hình biến môi trường:**
    Sao chép `.env.local` và điền các thông tin API URL hoặc Supabase Keys.
3.  **Chạy server phát triển:**
    ```bash
    npm run dev
    ```
    Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

## ☁️ Guideline kết nối Supabase và Backend public

Frontend hiện tại lấy dữ liệu chính qua backend API trong `src/lib/api.ts`. Supabase JS Client trong `src/lib/supabase.ts` chỉ cần thiết nếu frontend gọi Supabase trực tiếp.

### 1. Cấu hình biến môi trường
Tạo/cập nhật `.env.local` trong `code/fe/`:

```bash
# Backend API local hoặc public
API_URL=http://localhost:8000

# Chỉ cần nếu frontend gọi Supabase trực tiếp
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<anon-public-key>
```

Khi deploy production, đổi `API_URL` sang domain public của backend:

```bash
API_URL=https://api.kidlearn.example.com
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<anon-public-key>
```

Lưu ý: mọi biến bắt đầu bằng `NEXT_PUBLIC_` sẽ được bundle ra trình duyệt. Chỉ dùng anon public key, không dùng service role key.

### 2. Kiểm tra trước khi deploy

```bash
npm run lint
npm run build
```

Nếu build lỗi do không gọi được API, kiểm tra:

*   Backend public đã chạy và truy cập được `/api/themes`.
*   `API_URL` không có dấu `/` cuối nếu muốn giữ format hiện tại.
*   Backend đã cho phép CORS từ domain frontend production.

## 🌐 Guideline public Frontend server

### Cách 1: Deploy bằng Docker trên VPS
Trên server:

```bash
git clone <repo-url>
cd <repo>/code/fe
```

Tạo `.env.local` production:

```bash
API_URL=https://api.kidlearn.example.com
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<anon-public-key>
```

Build và chạy container:

```bash
docker build -t kidlearn-fe .
docker run -d --name kidlearn-fe --restart always -p 3000:3000 --env-file .env.local kidlearn-fe
```

Dockerfile hiện tại chạy `npm run dev`, phù hợp development hơn production. Khi public thật, nên đổi Dockerfile sang build production:

```dockerfile
FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "start"]
```

### Cách 2: Chạy thủ công bằng Node.js

```bash
npm ci
npm run build
npm run start
```

Ứng dụng sẽ chạy tại port `3000`.

### 3. Reverse proxy bằng Nginx
Ví dụ cấu hình Nginx:

```nginx
server {
    server_name kidlearn.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Bật HTTPS:

```bash
sudo certbot --nginx -d kidlearn.example.com
```

### 4. Checklist production

*   `API_URL` trỏ đúng backend public HTTPS.
*   Backend CORS cho phép domain frontend.
*   Chạy `npm run build` thành công trước khi restart service.
*   Kiểm tra trang chính, chọn theme, chơi game và lưu session.
*   Không commit `.env.local` lên git.

## 📁 Cấu trúc thư mục

*   `src/app`: Chứa các trang và layout chính.
*   `src/components`: Các thành phần giao diện (Welcome, Selector, Game, Result).
*   `src/store`: Quản lý trạng thái bằng Zustand.
*   `src/lib`: Các tiện ích cấu hình API và Supabase.
*   `public/assets`: Chứa tài nguyên âm thanh và hình ảnh của trò chơi.

## 📝 Nhật ký phát triển
Dự án đang trong Phase 1 (MVP) tập trung vào trò chơi Lật thẻ (Memory Match) và Nối hình (Matching Game).
