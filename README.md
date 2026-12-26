# HIỆU SUẤT PHẢN ỨNG TRONG ĐỜI SỐNG

**Slogan:** *Khám phá hóa học – Tính toán hiệu suất – Kết nối thực tiễn*

Web App giáo dục STEM Hóa học THPT được xây dựng bằng **React, TypeScript, Vite, Tailwind CSS, Recharts và KaTeX**, hỗ trợ học sinh hiểu bản chất hiệu suất phản ứng, luyện tập 10 dạng bài tập, thí nghiệm ảo, trò chơi tương tác và kiểm tra đánh giá.

---

## 1. Các chức năng chính

1. **Trang chủ**: Tên Web App, slogan, hình ảnh chủ đề hóa học, 5 nút điều hướng nhanh và câu hỏi khởi động có giải thích tức thì.
2. **Khám phá kiến thức**: Khái niệm hiệu suất phản ứng, công thức KaTeX và công thức biến đổi, 5 nguyên nhân làm giảm hiệu suất, bảng phân biệt *Hiệu suất phản ứng – Độ tinh khiết – Hiệu suất thu hồi*, và ví dụ nhiệt phân CaCO₃ có biểu đồ Recharts tương tác.
3. **Các dạng bài tập & Máy tính thông minh**:
   - Đầy đủ 10 dạng bài tập (Dạng 1 → Dạng 10), mỗi dạng gồm phương pháp giải, công thức, 2 ví dụ giải chi tiết và 10 bài tập luyện tập phân 3 mức độ (*Cơ bản, Vận dụng, Vận dụng cao*) — tổng cộng **100 bài tập luyện tập**.
   - **Máy tính hiệu suất thông minh** 6 chế độ với lựa chọn đơn vị (`g`, `kg`, `tấn`, `mol`, `mL`, `L`), biểu đồ, từng bước thay số và cảnh báo khi hiệu suất biểu kiến vượt quá 100%.
4. **Phòng thí nghiệm ảo**: Mô phỏng hoạt hình 5 phản ứng hóa học trọng tâm với thanh trượt điều chỉnh khối lượng, độ tinh khiết (0–100%), hiệu suất (0–100%) và biểu đồ cập nhật theo thời gian thực.
5. **Hóa học trong đời sống**: 8 chủ đề thực tiễn có phương trình cân bằng, câu hỏi vận dụng, bài tập tính toán và thông điệp bảo vệ môi trường.
6. **Trò chơi thử thách**: 5 trò chơi tương tác (*Ai là nhà hóa học thông thái*, *Giải cứu nhà máy hóa chất*, *Vòng quay hiệu suất*, *Ghép công thức*, *Đường đua hóa học*).
7. **Kiểm tra đánh giá**: Ngân hàng **125 câu hỏi đã xác minh** (trắc nghiệm 4 lựa chọn, đúng/sai, trả lời ngắn, tự luận có hướng dẫn chấm, bài toán thực tiễn) và 4 đề kiểm tra thang điểm 10 có đếm ngược.
8. **Bảng thành tích & Khu vực giáo viên**: Hồ sơ học sinh, thời gian học trực tiếp, 5 huy hiệu STEM, bộ lọc theo lớp, chấm điểm tự luận và **xuất báo cáo CSV tương thích Microsoft Excel (UTF-8 BOM)**.

---

## 2. Cấu trúc thư mục

```text
├── public/assets/aistudio/       # Hai hình ảnh nền do người dùng cung cấp
├── src/
│   ├── components/
│   │   ├── HomeView.tsx
│   │   ├── KnowledgeView.tsx
│   │   ├── ExercisesView.tsx
│   │   ├── SmartCalculator.tsx
│   │   ├── VirtualLabView.tsx
│   │   ├── RealWorldView.tsx
│   │   ├── GamesView.tsx
│   │   ├── AssessmentView.tsx
│   │   ├── LeaderboardView.tsx
│   │   ├── MathFormula.tsx       # Hiển thị công thức bằng KaTeX
│   │   └── PageBanner.tsx        # Banner dùng hai hình ảnh nền
│   ├── data/
│   │   ├── exerciseTypes.ts      # 10 dạng bài, 20 ví dụ, 100 bài tập
│   │   ├── questionBank.ts       # 125 câu hỏi + 4 đề kiểm tra
│   │   ├── realWorldTopics.ts    # 8 chủ đề hóa học trong đời sống
│   │   └── gameData.ts           # Dữ liệu 5 trò chơi
│   ├── utils/
│   │   ├── math.ts               # Xử lý số thập phân (dấu phẩy & dấu chấm)
│   │   ├── sound.ts              # Âm thanh phản hồi Web Audio API
│   │   └── storage.ts            # Lưu LocalStorage & xuất CSV UTF-8 BOM
│   ├── types.ts
│   ├── index.css
│   └── App.tsx
├── .env.example
├── package.json
└── README.md
```

---

## 3. Cài đặt và chạy cục bộ

```bash
npm install
npm run dev
```

Build bản sản phẩm:

```bash
npm run build
```

---

## 4. Đưa mã nguồn lên GitHub

```bash
git init
git add .
git commit -m "Initial commit: Hieu suat phan ung trong doi song"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/<ten-repo>.git
git push -u origin main
```

---

## 5. Triển khai lên Vercel

1. Đăng nhập [Vercel](https://vercel.com) và chọn **Add New Project**.
2. Kết nối tới repository GitHub vừa đẩy lên.
3. Giữ nguyên cấu hình mặc định:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Nếu sử dụng Supabase để đồng bộ trực tuyến, thêm biến môi trường `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` trong mục **Environment Variables**.
5. Nhấn **Deploy**.

---

## 6. Hướng dẫn cấu hình Supabase & tài khoản giáo viên (tùy chọn)

Ứng dụng hoạt động đầy đủ ở chế độ **học thử không cần đăng nhập** (lưu trữ bằng `LocalStorage`). Khi triển khai cho cả trường trên nhiều thiết bị:

1. Tạo dự án mới trên [Supabase](https://supabase.com).
2. Chạy SQL tạo bảng lưu kết quả kiểm tra:

```sql
create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  student_code text not null,
  student_name text not null,
  class_name text not null,
  exam_id text not null,
  exam_title text not null,
  score numeric(4,2) not null,
  auto_score numeric(4,2) not null,
  essay_score numeric(4,2) not null default 0,
  correct_count integer not null,
  wrong_count integer not null,
  duration_seconds integer not null,
  weak_types integer[] default '{}',
  submitted_at timestamptz not null default now()
);

alter table public.exam_attempts enable row level security;

-- Chỉ giáo viên đã xác thực mới được xem toàn bộ danh sách lớp
create policy "Teacher read attempts"
  on public.exam_attempts for select
  to authenticated
  using (auth.jwt() ->> 'role' = 'authenticated');

-- Cho phép học sinh gửi bài nộp
create policy "Students insert attempts"
  on public.exam_attempts for insert
  to anon, authenticated
  with check (true);
```

3. Tạo tài khoản giáo viên trong **Authentication → Users** trên Supabase Dashboard.
4. Sao chép **Project URL** và **anon public key** vào file `.env` dựa trên `.env.example`. Không công khai `service_role` key ở phía trình duyệt.
