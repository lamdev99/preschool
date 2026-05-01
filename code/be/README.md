# KidLearn VN Backend (FastAPI)

Chào mừng bạn đến với phần Backend của dự án **KidLearn VN**. Đây là hệ thống API được xây dựng bằng Python và FastAPI để quản lý dữ liệu trò chơi, lượt chơi và tích hợp với cơ sở dữ liệu PostgreSQL/Supabase.

## 🚀 Công nghệ sử dụng (Tech Stack)

*   **FastAPI**: Framework chính để xây dựng API hiệu suất cao.
*   **SQLAlchemy**: ORM để giao tiếp với cơ sở dữ liệu PostgreSQL.
*   **Supabase Python SDK**: Hỗ trợ tích hợp cloud nếu cần.
*   **Pydantic**: Xác thực dữ liệu (Data validation).
*   **Docker**: Đóng gói ứng dụng để chạy local mượt mà.

## 🛠️ Cấu trúc dự án

*   `main.py`: Chứa toàn bộ logic API và cấu hình database.
*   `requirements.txt`: Danh sách các thư viện cần cài đặt.
*   `.env`: Quản lý biến môi trường (Database URL, Supabase Keys).
*   `Dockerfile`: Cấu hình container cho Backend.

## 📡 Danh sách API Endpoints

### 1. Chủ đề (Themes)
*   `GET /api/themes`: Lấy danh sách các chủ đề (Con vật, Trái cây...).

### 2. Dữ liệu trò chơi (Items)
*   `GET /api/items?theme_id={id}`: Lấy danh sách các đối tượng (hình ảnh, âm thanh) thuộc một chủ đề.

### 3. Lượt chơi (Game Sessions)
*   `POST /api/sessions`: Lưu kết quả sau khi bé chơi xong.
*   `GET /api/sessions`: Lấy danh sách lịch sử chơi để hiển thị lên Dashboard.

## 💻 Hướng dẫn chạy local

### Cách 1: Sử dụng Docker (Khuyên dùng)
Bạn nên chạy từ thư mục `code/` ở ngoài bằng Docker Compose:
```bash
docker-compose up --build
```

### Cách 2: Chạy thủ công bằng Python
1.  **Tạo môi trường ảo:**
    ```bash
    python3 -m venv venv
    source venv/bin/activate
    ```
2.  **Cài đặt thư viện:**
    ```bash
    pip install -r requirements.txt
    ```
3.  **Cấu hình .env:** Tạo file `.env` và điền `DATABASE_URL` hoặc Supabase Keys.
4.  **Chạy ứng dụng:**
    ```bash
    uvicorn main:app --reload
    ```
    API sẽ chạy tại: [http://localhost:8000](http://localhost:8000)
    Tài liệu API (Swagger UI): [http://localhost:8000/docs](http://localhost:8000/docs)

## ☁️ Guideline đẩy Database lên Supabase

Backend có thể chạy với Supabase theo 2 hướng:

*   **Khuyên dùng cho production**: dùng `DATABASE_URL` trỏ tới PostgreSQL của Supabase để SQLAlchemy kết nối trực tiếp.
*   **Dùng Supabase SDK**: dùng `SUPABASE_URL` và `SUPABASE_ANON_KEY` nếu không cấu hình `DATABASE_URL`.

### 1. Tạo project Supabase
1.  Tạo project mới trên Supabase.
2.  Vào **Project Settings → Database** để lấy connection string PostgreSQL.
3.  Vào **Project Settings → API** để lấy `Project URL` và `anon public key`.

### 2. Tạo schema database
Mở **SQL Editor** trong Supabase và chạy nội dung file:

```text
code/db/init/01-schema.sql
```

File này tạo các bảng:

*   `Themes`
*   `Items`
*   `GameSessions`

Lưu ý: PostgreSQL tự chuyển tên bảng không đặt trong dấu quote về lowercase. Với file SQL hiện tại, bảng thực tế sẽ là `themes`, `items`, `gamesessions`, khớp với mode `DATABASE_URL`/SQLAlchemy. Nếu dùng Supabase SDK, cần đổi các lệnh `.table("Themes")`, `.table("Items")`, `.table("GameSessions")` trong `main.py` về lowercase, hoặc tạo bảng bằng quoted identifiers và giữ đúng PascalCase.

### 3. Cấu hình biến môi trường backend
Tạo/cập nhật `.env` trong `code/be/`:

```bash
# Cách 1: kết nối trực tiếp PostgreSQL Supabase
DATABASE_URL=postgresql://postgres:<password>@<host>:5432/postgres

# Cách 2: dùng Supabase SDK
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<anon-public-key>
```

Không commit `.env` hoặc service role key lên git. Backend hiện tại chỉ cần anon key nếu dùng Supabase SDK.

### 4. Kiểm tra kết nối
Chạy backend và mở:

```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

Kiểm tra:

*   `GET /` để xem mode đang chạy.
*   `GET /api/themes` để xác nhận đọc được dữ liệu từ Supabase.

## 🌐 Guideline public Backend server

### 1. Chuẩn bị server
Server cần có:

*   Docker và Docker Compose, hoặc Python 3.11+ nếu chạy thủ công.
*   Domain/subdomain trỏ về IP server, ví dụ `api.kidlearn.example.com`.
*   HTTPS bằng Nginx + Certbot, hoặc reverse proxy tương đương.

### 2. Deploy bằng Docker
Trên server:

```bash
git clone <repo-url>
cd <repo>/code
```

Tạo file `.env` ở thư mục `code/` để Docker Compose đọc biến:

```bash
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<anon-public-key>
```

Nếu dùng Supabase cloud thay cho PostgreSQL container local, cập nhật service `be` trong `docker-compose.yml` để bỏ `DATABASE_URL` local hoặc đổi sang connection string Supabase.

Chạy:

```bash
docker compose up -d --build be
docker compose logs -f be
```

API sẽ lắng nghe ở port `8000`.

### 3. Reverse proxy bằng Nginx
Ví dụ cấu hình Nginx:

```nginx
server {
    server_name api.kidlearn.example.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Sau đó bật HTTPS bằng Certbot:

```bash
sudo certbot --nginx -d api.kidlearn.example.com
```

### 4. Checklist production

*   Đổi `allow_origins=["*"]` trong `main.py` thành domain frontend thật, ví dụ `https://kidlearn.example.com`.
*   Không expose port database ra internet.
*   Không dùng `--reload` cho production. Nên đổi command Docker sang `uvicorn main:app --host 0.0.0.0 --port 8000`.
*   Kiểm tra `/docs` và `/api/themes` sau khi deploy.
*   Backup dữ liệu Supabase theo lịch nếu có dữ liệu người dùng thật.

## 📝 Ghi chú
Phần backend này được thiết kế để hoạt động linh hoạt: ưu tiên sử dụng PostgreSQL local khi chạy Docker, hoặc có thể cấu hình để kết nối trực tiếp với Supabase Cloud.
