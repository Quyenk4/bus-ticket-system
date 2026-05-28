# 🎨 Bus Ticket Frontend

React + Vite frontend cho hệ thống Bus Ticket System.

---

## 🚀 Công nghệ
- React 18
- Vite
- Tailwind CSS
- Axios

---

## ⚙️ Cài đặt
1. `npm install`
2. Copy `.env.example` -> `.env`.
3. Cập nhật `VITE_API_BASE_URL`.
4. `npm run dev`

---

## 🏗️ Cấu trúc
- `src/services/api.js`: Cấu hình Axios với interceptor xử lý `status` và `timestamp`.
- `src/services/health.js`: Gọi API health check.
