# ⚡ Server Manager — Team

Web app quản lý server & hosting dùng chung cho cả team.

---

## 🚀 Deploy lên Render.com (Miễn phí)

### Bước 1 — Tạo tài khoản GitHub
1. Vào https://github.com và đăng ký tài khoản miễn phí
2. Tạo repo mới: nhấn **New** → đặt tên `server-manager` → **Create repository**

### Bước 2 — Upload code
Sau khi tạo repo, GitHub sẽ hướng dẫn upload. Bạn upload 3 file:
- `server.js`
- `index.html`  
- `package.json`

(Kéo thả 3 file vào trang GitHub là xong)

### Bước 3 — Tạo tài khoản Render
1. Vào https://render.com → **Get Started for Free**
2. Đăng ký bằng tài khoản GitHub (tiện nhất)

### Bước 4 — Tạo Web Service
1. Nhấn **New** → **Web Service**
2. Chọn repo `server-manager` vừa tạo
3. Điền thông tin:
   - **Name**: server-manager (hoặc tên bạn muốn)
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Kéo xuống phần **Environment Variables**, thêm:
   - Key: `ADMIN_PASSWORD`
   - Value: `(đặt mật khẩu bí mật cho team)`
5. Nhấn **Create Web Service**

### Bước 5 — Dùng thôi!
- Render sẽ build & deploy (~2 phút)
- Bạn sẽ có link dạng: `https://server-manager-xxxx.onrender.com`
- Gửi link + mật khẩu cho cả team → mở trình duyệt là dùng được!

---

## 📋 Lưu ý quan trọng

### Mật khẩu (ADMIN_PASSWORD)
- Tất cả thành viên dùng **cùng 1 mật khẩu** để đăng nhập
- Đổi mật khẩu: vào Render → Environment → sửa `ADMIN_PASSWORD` → Redeploy
- **Giữ bí mật**, ai có link + mật khẩu đều truy cập được

### Đồng bộ dữ liệu
- Dữ liệu lưu trong file `data.json` trên server
- App tự đồng bộ mỗi 30 giây
- Nhấn nút 🔄 để đồng bộ thủ công ngay lập tức

### Free tier Render
- Miễn phí hoàn toàn
- Server sẽ "ngủ" sau 15 phút không dùng → lần đầu mở sẽ chờ ~30 giây
- Để tránh ngủ: dùng https://uptimerobot.com (miễn phí) ping app mỗi 10 phút

---

## 🔧 Đổi mật khẩu

1. Vào Render Dashboard → chọn service
2. **Environment** → sửa giá trị `ADMIN_PASSWORD`
3. **Save Changes** → Render tự redeploy (~1 phút)
