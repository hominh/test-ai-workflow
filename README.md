# Agentic Task API

Một API nhỏ, không có dependency, dùng để thực hành GitHub Actions và AI coding agents.

## Chạy local

```bash
npm test
npm start
```

API chạy ở `http://localhost:3000`.

| Method  | Route                 | Mục đích                                                  |
| ------- | --------------------- | --------------------------------------------------------- |
| `GET`   | `/health`             | Kiểm tra dịch vụ                                          |
| `GET`   | `/tasks`              | Danh sách task                                            |
| `POST`  | `/tasks`              | Tạo task với JSON `{ "title": "...", "priority": "..." }` |
| `PATCH` | `/tasks/:id/complete` | Đánh dấu hoàn thành                                       |

`priority` là tùy chọn khi tạo task: `low`, `medium`, hoặc `high`. Nếu bỏ qua, API dùng mặc định là `medium`.

Ví dụ:

```json
{ "title": "Deploy app", "priority": "high" }
```

## Bài thực hành agent đầu tiên

1. Tạo repository GitHub từ thư mục này và push nhánh `main`.
2. Tạo một issue có nội dung: “Add a priority field to tasks”.
3. Dùng coding agent để tạo kế hoạch, yêu cầu bạn duyệt kế hoạch, sau đó mới cho agent tạo pull request.
4. Review PR và kiểm tra CI trước khi merge.

Khi đã quen, bước tiếp theo là thêm workflow chỉ đọc để phân tích các lần CI thất bại và mở issue gợi ý cách sửa.

## GitHub workflow practice

All changes should be proposed through a pull request and validated by CI.
