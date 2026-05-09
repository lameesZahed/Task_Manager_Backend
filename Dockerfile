# اختيار الصورة الأساسية لـ Node.js
FROM node:20

# تحديد مجلد العمل داخل الحاوية
WORKDIR /app

# نسخ ملفات التعريف وتثبيت المكتبات
COPY package*.json ./
RUN npm install

# نسخ باقي كود السيرفر
COPY . .

# البورت اللي السيرفر شغال عليه
EXPOSE 3000

# أمر تشغيل السيرفر
CMD ["node", "index.js"]
