# HƯỚNG DẪN ĐƯA WEB LÊN RENDER DẠNG WEB SERVICE (NODE.JS)

Dự án đã được cấu hình sẵn máy chủ Node.js tối ưu (`server.js` + `package.json` + `render.yaml`) tự động nhận cổng `PORT` trên `0.0.0.0`, nén Gzip tăng tốc và có sẵn đường dẫn `/healthz` để chạy mượt mà dưới dạng **Web Service** trên Render.

---

## BƯỚC 1: Đưa toàn bộ code lên GitHub

1. Truy cập [https://github.com/new](https://github.com/new) -> Tạo một kho chứa mới (ví dụ: `web-ca-nhan`, để Public hoặc Private đều được) -> Bấm **Create repository**.
2. Mở **PowerShell** trên máy tính và chạy lần lượt các lệnh sau *(nhớ thay link GitHub bằng link repo của bạn)*:

```powershell
cd "C:\web cá nhân"
git init
git add .
git commit -m "Deploy Node.js Web Service for Render"
git branch -M main
git remote add origin https://github.com/TEN_GITHUB_CUA_BAN/web-ca-nhan.git
git push -u origin main
```

---

## BƯỚC 2: Tạo Web Service trên Render

1. Đăng nhập vào [https://dashboard.render.com](https://dashboard.render.com) bằng tài khoản **GitHub**.
2. Ở góc phải trên cùng, bấm nút **New +** -> Chọn **Web Service**.
3. Chọn kho chứa `web-ca-nhan` bạn vừa đẩy lên -> Bấm **Connect**.
4. Điền các mục cấu hình như sau:
   - **Name**: `vantienkhanh` *(sẽ tạo link `https://vantienkhanh.onrender.com`)*
   - **Language / Runtime**: `Node`
   - **Branch**: `main`
   - **Region**: `Singapore (Southeast Asia)` *(chọn Singapore để tốc độ về Việt Nam & Châu Á nhanh nhất!)*
   - **Root Directory**: *(để trống)*
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Chọn **Free** (hoặc **Starter** nếu muốn chạy thương mại không ngủ).
5. Bấm **deploy Web Service** (hoặc **Create Web Service**).
6. Đợi khoảng **30–45 giây**, Log hiện dòng `[VTK Web Service] Running at http://0.0.0.0:10000` và trạng thái chuyển sang **Live** màu xanh là hoàn tất!

---

## BƯỚC 3 (Mẹo cực hay): Giữ Web Service gói Free luôn thức 24/7

Trên Render, dạng **Web Service gói Free** mặc định sẽ tạm nghỉ nếu 15 phút không có người vào. Mình đã lập trình sẵn cổng kiểm tra siêu nhẹ tại `/healthz` cho bạn:

1. Vào trang miễn phí [https://cron-job.org](https://cron-job.org) (hoặc **UptimeRobot**).
2. Tạo 1 lệnh ping miễn phí tới địa chỉ:
   `https://<ten-du-an-cua-ban>.onrender.com/healthz`
3. Đặt chu kỳ chạy **mỗi 10 phút / lần** -> Web Service của bạn sẽ **thức 24/7 không bao giờ bị trễ nhịp tải đầu tiên**!

---

## BƯỚC 4 (Tùy chọn): Gắn tên miền riêng `vantienkhanh.id.vn`

1. Trong Web Service trên Render, vào **Settings** -> **Custom Domains** -> Bấm **Add Custom Domain** -> Nhập `vantienkhanh.id.vn`.
2. Tại trang quản lý DNS tên miền (như Mắt Bão), cấu hình 2 bản ghi:
   - Loại **A** | Host: `@` | Giá trị: `216.24.57.1`
   - Loại **CNAME** | Host: `www` | Giá trị: `<ten-du-an-cua-ban>.onrender.com`
3. Quay lại Render bấm **Verify** để tự động kích hoạt **HTTPS (SSL)**.

---

## CẬP NHẬT WEB SAU NÀY

Mỗi khi sửa giao diện trên máy tính, chỉ cần chạy 3 lệnh trong PowerShell là Render tự động build & chạy lại bản mới:

```powershell
cd "C:\web cá nhân"
git add .
git commit -m "Update web"
git push
```
