# استخدام Node.js كبيئة عمل
FROM node:18-alpine

# تحديد مسار العمل داخل الكونتينر
WORKDIR /app

# نسخ ملفات تعريف الاعتمادات
COPY package*.json ./

# تثبيت المكتبات
RUN npm install

# نسخ باقي ملفات المشروع
COPY . .

# بناء المشروع للإنتاج
RUN npm run build

# تثبيت سيرفر بسيط لخدمة ملفات البناء (serve)
RUN npm install -g serve

# المنفذ اللي هيشتغل عليه المشروع
EXPOSE 3000

# الأمر اللي بيشغل المشروع
CMD ["serve", "-s", "build"]