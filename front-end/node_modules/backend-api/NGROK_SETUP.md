# 🌐 إعداد Ngrok مع Webhook - دليل شامل

## المشكلة الحالية
Facebook يحاول الوصول إلى `https://776249283990.ngrok-free.app/webhook` لكن الخادم لا يستجيب.

## الحل

### 1️⃣ تشغيل الخادم المحلي
```bash
cd backend
npm run dev
```

### 2️⃣ تشغيل Ngrok
```bash
ngrok http 5000
```

### 3️⃣ نسخ عنوان Ngrok
من terminal ngrok، انسخ العنوان:
```
Forwarding    https://776249283990.ngrok-free.app -> http://localhost:5000
```

### 4️⃣ إعداد Webhook في Facebook
- **Callback URL:** `https://776249283990.ngrok-free.app/webhook`
- **Verify Token:** `92cceefc09c632685de451656e1c7423f8dd975559bc15af35bea937cedfca45`

### 5️⃣ إضافة رمز التحقق إلى .env
```env
FB_VERIFY_TOKEN=92cceefc09c632685de451656e1c7423f8dd975559bc15af35bea937cedfca45
```

## ملاحظات مهمة

### ⚠️ Ngrok يتغير في كل مرة
- عنوان ngrok يتغير في كل مرة تشغل فيه
- يجب تحديث Callback URL في Facebook في كل مرة

### 🔒 الأمان
- ngrok يعرض خادمك المحلي للإنترنت
- استخدمه للتطوير فقط
- لا تستخدمه في الإنتاج

### 📱 اختبار Webhook
1. أرسل رسالة إلى صفحتك على Facebook
2. تحقق من logs الخادم
3. تأكد من استلام الرسالة

## استكشاف الأخطاء

### ❌ "Webhook not responding"
1. تأكد من أن الخادم يعمل على port 5000
2. تأكد من أن ngrok يعمل
3. تحقق من عنوان ngrok في terminal

### ❌ "Verification failed"
1. تأكد من صحة رمز التحقق
2. تأكد من تحديث .env
3. أعد تشغيل الخادم

## الخلاصة
ngrok ينشئ نفق من الإنترنت إلى خادمك المحلي، مما يسمح لـ Facebook بالوصول إلى webhook الخاص بك!
