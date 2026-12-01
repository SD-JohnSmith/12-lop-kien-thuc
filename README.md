# 12 Lớp Kiến Thức

Thư viện học tập tiếng Việt từ lớp 1 đến lớp 12.

## Phiên bản nền tảng

Website hiện dùng HTML, CSS và JavaScript thuần trong một tệp `index.html`, không cần cài đặt thư viện hoặc máy chủ ứng dụng. Giao diện tương thích điện thoại và máy tính.

### Tính năng hiện có
- Trang chủ và giới thiệu thư viện
- Lọc 12 lớp theo Tiểu học, THCS, THPT
- Khu vực môn học trọng tâm và các môn khác
- Tìm kiếm trong dữ liệu bài mẫu
- Trang đọc bài mẫu dạng hộp thoại

## Chạy thử
Mở `index.html` bằng trình duyệt hoặc dùng VS Code Live Server.

## Nguyên tắc biên soạn nội dung

Khung chương trình là Chương trình Giáo dục phổ thông 2018 của Bộ Giáo dục và Đào tạo. Khi phát triển từng bài cần:
1. Ghi rõ lớp, môn, chủ đề và yêu cầu cần đạt.
2. Trình bày kiến thức cốt lõi, giải thích, ví dụ và các bước vận dụng.
3. Bổ sung lỗi thường gặp, bài tập và đáp án có giải thích.
4. Ghi nguồn tham khảo và ngày kiểm tra.
5. Phân biệt nội dung chương trình cốt lõi với phần mở rộng và nội dung riêng của từng bộ sách.

Các cập nhật năm 2025–2026 chỉ được đưa vào khi có văn bản hoặc nguồn chính thức xác minh được. Không xem vài bài mẫu trong phiên bản nền này là thư viện kiến thức hoàn chỉnh.

Nguồn chính thức ưu tiên: [Bộ Giáo dục và Đào tạo](https://moet.gov.vn/).

## Kiến thức hôm nay — cập nhật tự động

- Trang chủ đọc dữ liệu từ `data/daily.json`.
- Nội dung được chọn từ ngân hàng học liệu đã biên tập tại `data/daily-bank.json`.
- GitHub Actions chạy theo lịch **00:07 UTC mỗi ngày (07:07 giờ Việt Nam)** và cập nhật tệp dữ liệu.
- Có thể chạy thủ công trong GitHub: **Actions → Update daily knowledge → Run workflow**.
- Bộ cập nhật không tự bịa kiến thức hoặc tự thu thập tin tức chưa kiểm chứng. Đây là cơ chế luân phiên nội dung đã chuẩn bị; muốn thêm kiến thức mới cần bổ sung và rà soát ngân hàng học liệu.
- Nếu lịch chạy bị GitHub trì hoãn hoặc Actions chưa được bật, trang vẫn hiển thị nội dung dự phòng.

Các tệp liên quan:
- `data/daily-bank.json`: ngân hàng nội dung.
- `data/daily.json`: nội dung đang hiển thị.
- `scripts/update-daily.mjs`: chọn nội dung theo ngày.
- `.github/workflows/daily-knowledge.yml`: lịch chạy tự động.
