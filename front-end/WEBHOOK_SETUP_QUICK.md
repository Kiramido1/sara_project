# 🚀 إعداد Webhook سريع - دليل شامل

## المشكلة
تحتاج إلى رمز التحقق (Verification Code) لإعداد webhook في Facebook.

## الحل السريع

### 1️⃣ إنشاء رمز التحقق
```bash
cd backend
npm run generate-verify-token
```

### 2️⃣ نسخ الرمز
انسخ الرمز الذي يظهر في Terminal.

### 3️⃣ إضافة الرمز إلى ملف .env
```env
FB_VERIFY_TOKEN=your_generated_token_here
```

### 4️⃣ إعداد Webhook في Facebook
1. اذهب إلى [Facebook Developers](https://developers.facebook.com)
2. اختر تطبيقك
3. اذهب إلى **Webhooks**
4. أضف webhook جديد:
   - **Callback URL:** `https://localhost:5001/webhook`
   - **Verify Token:** الصق الرمز الذي أنشأته

### 5️⃣ تشغيل الخادم
```bash
npm run dev:https
```

## تفاصيل Webhook

### 📍 Endpoint
```
POST https://localhost:5001/webhook
```

### 🔐 Verification
Facebook سيرسل طلب GET للتحقق:
```
GET https://localhost:5001/webhook?hub.mode=subscribe&hub.challenge=CHALLENGE_ACCEPTED&hub.verify_token=YOUR_TOKEN
```

### 📨 Message Events
سيستقبل الخادم:
- رسائل جديدة
- تغييرات حالة الرسائل
- تفاعلات المستخدمين

## استكشاف الأخطاء

### ❌ "Failed to verify callback URL"
1. تأكد من أن الخادم يعمل
2. تأكد من صحة رمز التحقق
3. تأكد من أن URL صحيح

### ❌ "Webhook not responding"
1. تأكد من أن الخادم يعمل على HTTPS
2. تأكد من أن webhook endpoint يعمل
3. تحقق من logs الخادم

## ملاحظات مهمة

### 🔒 الأمان
- لا تشارك رمز التحقق مع أي شخص
- استخدم رموز مختلفة للتطوير والإنتاج
- لا تضع الرمز في version control

### 🌐 HTTPS مطلوب
Facebook يتطلب HTTPS للwebhooks. استخدم:
```bash
npm run dev:https
```

### 📱 اختبار Webhook
بعد الإعداد، أرسل رسالة إلى صفحتك على Facebook لاختبار webhook.

---

**للمزيد من التفاصيل:** راجع [WEBHOOK_SETUP.md](backend/WEBHOOK_SETUP.md)
