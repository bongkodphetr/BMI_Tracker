# BMI Tracker Application

Web Application สำหรับคำนวณและติดตามค่าดัชนีมวลกาย (BMI) พร้อมระบบบันทึกประวัติและกราฟแสดงแนวโน้มสุขภาพ พัฒนาด้วย Next.js และ Tailwind CSS

## 📋 Features (คุณสมบัติหลัก)
- **BMI Calculation:** คำนวณค่า BMI จากน้ำหนักและส่วนสูง พร้อมแปลผล (ผอม, ปกติ, อ้วน)
- **History Tracking:** บันทึกประวัติการคำนวณลงใน Local Storage (ไม่หายเมื่อปิด Browser)
- **Trend Visualization:** แสดงกราฟ Area Chart เพื่อดูแนวโน้มสุขภาพย้อนหลัง
- **Responsive Design:** รองรับการใช้งานทั้งบนคอมพิวเตอร์ แท็บเล็ต และมือถือ
- **Data Management:** สามารถลบรายการประวัติที่ไม่ต้องการได้

## 🛠 Tech Stack (เทคโนโลยีที่ใช้)
- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Charts:** [Recharts](https://recharts.org/)
- **Animation:** [Framer Motion](https://www.framer.com/motion/)

## 🚀 Getting Started (การติดตั้งและใช้งาน)

### Prerequisites (สิ่งที่ต้องมี)
- [Node.js](https://nodejs.org/) (Version 18.17 or later)
- npm (มาพร้อมกับ Node.js)

### Installation (ขั้นตอนการติดตั้ง)
1. เปิด Terminal และเข้าไปยังโฟลเดอร์ `04_Implementation`
   ```bash
   cd 04_Implementation
   ```

2. ติดตั้ง Dependencies
   ```bash
   npm install
   ```

### Running Locally (การรันโปรแกรม)
1. รัน Development Server
   ```bash
   npm run dev
   ```

2. เปิด Browser และไปที่ URL:
   [http://localhost:3000](http://localhost:3000)

### Building for Production (การ Build เพื่อใช้งานจริง)
หากต้องการ Build โปรเจกต์เป็น Production version:
```bash
npm run build
npm start
```
