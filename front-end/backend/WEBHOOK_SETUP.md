# 🔗 Webhook Setup Guide

## 🎯 الغرض
إعداد Webhook لاستقبال الأحداث من Meta (Facebook/Instagram) في الوقت الفعلي.

## 📁 الملفات المضافة

### 1. `src/modules/webhook/routes.ts`
- **GET /webhook**: للتحقق من الـ Verify Token
- **POST /webhook**: لاستقبال الأحداث من Meta
- **GET /webhook/health**: للتحقق من حالة Webhook

## 🔧 الإعداد

### 1. إضافة متغير البيئة
أضف هذا السطر إلى ملف `.env`:
```env
WEBHOOK_VERIFY_TOKEN=mySecretVerifyToken
```

### 2. تحديث app.ts
تم إضافة Webhook Routes إلى التطبيق:
```typescript
import webhookRoutes from './modules/webhook/routes';
app.use('/', webhookRoutes);
```

## 🌐 نقاط النهاية المتاحة

### 1. التحقق من Webhook
```
GET http://localhost:5000/webhook
```
**المعاملات المطلوبة:**
- `hub.mode=subscribe`
- `hub.verify_token=mySecretVerifyToken`
- `hub.challenge=[challenge_string]`

### 2. استقبال الأحداث
```
POST http://localhost:5000/webhook
```

### 3. فحص الحالة
```
GET http://localhost:5000/webhook/health
```

## 🔗 إعداد Meta Developer Console

### 1. Facebook App Settings
1. اذهب إلى [Facebook Developer Console](https://developers.facebook.com/)
2. اختر تطبيقك: `769171535699392`
3. اذهب إلى **Webhooks** في القائمة الجانبية

### 2. إضافة Webhook
- **Callback URL**: `http://localhost:5000/webhook`
- **Verify Token**: `mySecretVerifyToken`
- **Fields**: اختر الحقول المطلوبة

### 3. اختبار Webhook
```bash
# اختبار التحقق
curl "http://localhost:5000/webhook?hub.mode=subscribe&hub.verify_token=mySecretVerifyToken&hub.challenge=test123"

# اختبار استقبال الأحداث
curl -X POST http://localhost:5000/webhook \
  -H "Content-Type: application/json" \
  -d '{"object":"instagram","entry":[{"id":"123","time":1234567890}]}'
```

## 📊 الأحداث المدعومة

### 1. Instagram Events
- **Messages**: الرسائل الواردة
- **Comments**: التعليقات الجديدة
- **Likes**: الإعجابات الجديدة
- **Story Replies**: ردود على القصص

### 2. Facebook Page Events
- **Messages**: الرسائل الواردة
- **Comments**: التعليقات الجديدة
- **Page Changes**: تغييرات الصفحة

## 🔍 مراقبة الأحداث

### 1. في Terminal
ستظهر رسائل مثل:
```
📨 Webhook Event received: { body: {...}, headers: {...} }
📸 Instagram webhook event: { entry: [...] }
💬 Instagram message received: { ... }
```

### 2. في Logs
جميع الأحداث مسجلة في ملفات الـ Logs.

## ⚠️ ملاحظات مهمة

### 1. الأمان
- استخدم Verify Token قوي في الإنتاج
- تأكد من أن HTTPS مفعل في الإنتاج
- تحقق من صحة الطلبات

### 2. الأداء
- استجيب بسرعة (أقل من 20 ثانية)
- استخدم معالجة غير متزامنة للأحداث الثقيلة
- احتفظ بـ Logs للأحداث المهمة

### 3. الإنتاج
- استخدم HTTPS
- استخدم Verify Token قوي
- أضف Rate Limiting
- أضف Error Handling

## 🚀 اختبار Webhook

### 1. اختبار محلي
```bash
# تشغيل الباك إند
cd backend && npm run dev

# اختبار في Terminal آخر
curl http://localhost:5000/webhook/health
```

### 2. اختبار مع Meta
1. أضف Webhook في Meta Console
2. أرسل رسالة تجريبية
3. تحقق من الـ Logs

## 📞 استكشاف الأخطاء

### 1. Webhook لا يعمل
- تحقق من أن الباك إند يعمل
- تحقق من صحة الـ URL
- تحقق من الـ Verify Token

### 2. لا تصل الأحداث
- تحقق من إعدادات Meta Console
- تحقق من الـ Logs
- تأكد من أن HTTPS مفعل (في الإنتاج)

### 3. أخطاء في الـ Logs
- تحقق من صحة البيانات المستلمة
- تحقق من معالجة الأحداث
- أضف Error Handling

---

## 🎉 النتيجة

بعد إعداد Webhook:
- ✅ يمكنك استقبال الأحداث من Meta
- ✅ يمكنك معالجة الرسائل والتعليقات
- ✅ يمكنك الرد التلقائي على الرسائل
- ✅ يمكنك تتبع نشاط المستخدمين

**Webhook جاهز للاستخدام!** 🚀
