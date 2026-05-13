# 🎬 Cybersoft Cinema - Tài Liệu Mô Tả Mô Hình Frontend

Tài liệu này mô tả chi tiết **mô hình kiến trúc, cấu trúc tổ chức thành phần (Component Model)** và **cơ chế quản lý tương tác** được áp dụng trong lớp giao diện (Frontend) của dự án Cybersoft Cinema.

---

## 1. 🏛️ Tổng Quan Mô Hình Kiến Trúc Frontend

Dự án áp dụng mô hình **Client-Side Rendering (CSR) thuần túy** dựa trên các tiêu chuẩn Web cốt lõi (HTML5, CSS3, Vanilla JavaScript), tập trung vào hiệu năng cao, khả năng tương thích tốt và dễ dàng tích hợp với các hệ thống Backend/API sau này.

Kiến trúc Frontend được phân tách rõ ràng thành 3 lớp trách nhiệm:
* **Lớp Cấu trúc (Structural Layer):** Sử dụng **HTML5 Semantic** để định nghĩa rõ ràng ngữ nghĩa của từng vùng nội dung (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
* **Lớp Trình bày & Kiểu dáng (Styling Layer):** Xây dựng theo **Hệ thống Thiết kế (Design System)** độc lập, quản lý bằng Vanilla CSS kết hợp phương pháp luận **BEM**.
* **Lớp Logic & Tương tác (Behavioral Layer):** Quản lý trạng thái và thao tác DOM trực tiếp bằng **Vanilla JavaScript** thông qua cơ chế Lắng nghe sự kiện (Event Delegation & Listeners).

---

## 2. 🧩 Mô Hình Tổ Chức Thành Phần (UI Component Model)

Giao diện được mô-đun hóa thành các khối thành phần (Blocks) mang tính tái sử dụng cao:

### 2.1. Mô hình Bộ lọc Đặt vé Nhanh (Cascading Booking Filter)
* **Cơ chế hoạt động:** Mô hình luồng dữ liệu phụ thuộc một chiều (One-way cascading state).
* **Quy trình:** Lựa chọn **Phim** ➔ Mở khóa danh sách **Rạp** ➔ Mở khóa **Ngày chiếu** ➔ Mở khóa **Suất chiếu** ➔ Kích hoạt nút **Mua Vé Ngay**.
* Giúp định hướng người dùng hoàn thành biểu mẫu đặt vé một cách chính xác, tránh lỗi chọn các suất chiếu không tồn tại.

### 2.2. Mô hình Hiển thị Danh sách Phim (Tabbed Grid Model)
* **Cấu trúc:** Lưới linh hoạt (CSS Grid) kết hợp cơ chế Tabs chuyển đổi trạng thái.
* **Trạng thái hiển thị:** Phân tách rõ ràng giữa danh sách phim **Đang Chiếu** và **Sắp Chiếu**.
* **Thành phần con (Movie Card):** Tích hợp đầy đủ các lớp thông tin trực quan: Poster phim, bộ lọc màu (CSS Filters mô phỏng hình ảnh đa dạng), Nhãn phân loại độ tuổi (C18, C16, P), và các nút Kích hoạt Modal (Xem Trailer, Đặt vé).

### 2.3. Mô hình Phân cấp Hệ thống Cụm Rạp (Cinemas Hierarchy Matrix)
Tổ chức luồng thông tin theo mô hình phân cấp 3 chiều trên cùng một không gian hiển thị (Tabbed Matrix):
1. **Cấp 1 - Hệ thống Rạp (Cinema Systems):** Thanh điều hướng dọc/ngang chọn các thương hiệu đối tác (CGV, BHD, Lotte, Galaxy, Cinestar).
2. **Cấp 2 - Cụm Rạp / Chi nhánh (Branches):** Danh sách các rạp chiếu trực thuộc hệ thống được chọn (kèm địa chỉ và liên kết bản đồ).
3. **Cấp 3 - Lịch chiếu chi tiết (Showtimes Matrix):** Hiển thị danh sách phim đang chiếu tại rạp đó kèm công nghệ phòng chiếu (2D, 3D, IMAX) và mốc thời gian cụ thể.

---

## 3. 🔄 Mô Hình Quản Lý Trạng Thái & Tương Tác (State & Interaction Model)

### 3.1. Mô hình Sơ đồ Phòng chiếu & Ghế ngồi (Seat Selection Matrix)
Được tích hợp bên trong **Booking Modal** để mô phỏng quy trình chọn chỗ ngồi thực tế:
* **Mô hình Trạng thái Ghế (Seat States):**
  * `Trống (Available)`: Cho phép người dùng nhấp để chọn.
  * `Đang chọn (Selected)`: Trạng thái tạm thời được tô sáng, đưa vào mảng tính toán chi phí.
  * `Đã đặt (Reserved)`: Bị vô hiệu hóa thao tác (disabled) kèm màu sắc nhận diện riêng.
* **Đồng bộ Dữ liệu Động (Reactivity):** Mỗi khi trạng thái ghế thay đổi, hệ thống lập tức cập nhật mảng ghế đang chọn và tự động tính toán, hiển thị **Tổng tiền thanh toán** theo thời gian thực.

### 3.2. Mô hình Quản lý Cửa sổ Trôi (Modal Flow Model)
* Quản lý tập trung thông qua các hàm mở/đóng Modal (`openBookingModal`, `openTrailer`, `closeModal`).
* Hỗ trợ lớp phủ tối (Overlay) ngắt tương tác với nền trang web chính, giúp người dùng tập trung hoàn toàn vào tác vụ hiện tại.

---

## 4. 🎨 Mô Hình Hệ Thống Thiết Kế (Design System & Styling Model)

* **Phương pháp BEM (Block__Element--Modifier):**
  * *Block:* `movie-card`, `booking-filter`, `header`
  * *Element:* `movie-card__poster`, `movie-card__title`
  * *Modifier:* `btn--primary`, `btn--glow`, `header--scrolled`
* **Ngôn ngữ Thiết kế Cao cấp (Premium Aesthetics):**
  * **Glassmorphism:** Sử dụng nền bán trong suốt kết hợp hiệu ứng mờ nền (`backdrop-filter: blur`) tạo chiều sâu cho các Modal và thanh Header khi cuộn.
  * **Vibrant Gradients & Glows:** Áp dụng dải màu chuyển động trên các tiêu đề chính và đổ bóng phát sáng nhằm thu hút tối đa sự chú ý của người dùng.

---

## 5. 📂 Cấu Trúc Thư Mục Dự Án (Workspace Directory Structure)

Nhằm chuẩn bị cho việc tích hợp hệ thống máy chủ và cơ sở dữ liệu trong tương lai, không gian làm việc được tổ chức tách biệt hoàn toàn giữa hai phân hệ:

```text
📦 scratch
 ┣ 📂 backend          # Thư mục dành riêng cho việc phát triển mã nguồn phía máy chủ (API/DB)
 ┣ 📂 frontend         # Thư mục chứa toàn bộ ứng dụng giao diện người dùng
 ┃ ┣ 📂 images         # Nơi gom tập trung toàn bộ tài nguyên hình ảnh (banner, poster, mockup)
 ┃ ┣ 📜 index.html     # Tệp giao diện chính tích hợp DOM & mã xử lý logic JS
 ┃ ┗ 📜 style.css      # Tệp định dạng kiểu dáng (Vanilla CSS thuần BEM)
 ┗ 📜 README.md        # Tài liệu mô tả cấu trúc và kiến trúc dự án
```
