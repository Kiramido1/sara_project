# 🔒 حل مشكلة Facebook HTTPS - دليل شامل

## المشكلة
Facebook يكتشف أن التطبيق لا يستخدم اتصالاً آمناً (HTTPS) لنقل المعلومات، وهذا يمنع تسجيل الدخول بحساب Facebook.

## الحل
نحتاج إلى إعداد HTTPS للخادم المحلي باستخدام شهادات SSL ذاتية التوقيع.

## الخطوات

### 1. إنشاء شهادات SSL
```bash
cd backend
npm run generate-ssl
```

**ملاحظة:** تأكد من تثبيت OpenSSL على نظامك:
- **Windows:** حمل من [https://slproweb.com/products/Win32OpenSSL.html](https://slproweb.com/products/Win32OpenSSL.html)
- **macOS:** `brew install openssl`
- **Linux:** `sudo apt-get install openssl`

### 2. تشغيل الخادم مع HTTPS
```bash
cd backend
npm run dev:https
```

### 3. تحديث إعدادات Facebook
في [Facebook Developers](https://developers.facebook.com):

1. اذهب إلى تطبيقك
2. في **Facebook Login > Settings**
3. أضف `https://localhost:5001` إلى **Valid OAuth Redirect URIs**
4. أضف `https://localhost:5001` إلى **App Domains**

### 4. تحديث ملف .env
```env
HTTPS_PORT=5001
FRONTEND_ORIGIN=https://localhost:5001
FB_CALLBACK_URL=https://localhost:5001/auth/facebook/callback
```

## الملفات المحدثة

### backend/https-server.ts
خادم HTTPS جديد يدعم شهادات SSL.

### backend/scripts/generate-ssl.js
سكريبت لإنشاء شهادات SSL ذاتية التوقيع.

### backend/package.json
أوامر جديدة:
- `npm run dev:https` - تشغيل الخادم مع HTTPS
- `npm run generate-ssl` - إنشاء شهادات SSL

## ملاحظات مهمة

### ⚠️ تحذير الأمان
عند فتح `https://localhost:5001` في المتصفح:
1. ستظهر رسالة تحذير أمنية
2. انقر على **Advanced**
3. انقر على **Proceed to localhost (unsafe)**

### 🔄 تبديل بين HTTP و HTTPS
- **HTTP:** `npm run dev` (localhost:5000)
- **HTTPS:** `npm run dev:https` (localhost:5001)

### 📱 اختبار Facebook Login
بعد إعداد HTTPS:
1. افتح `https://localhost:5001`
2. جرب تسجيل الدخول بحساب Facebook
3. يجب أن يعمل بدون مشاكل

## استكشاف الأخطاء

### مشكلة: "OpenSSL is not installed"
```bash
# Windows
# حمل OpenSSL من الموقع الرسمي

# macOS
brew install openssl

# Linux
sudo apt-get install openssl
```

### مشكلة: "Certificate not trusted"
هذا طبيعي مع الشهادات الذاتية التوقيع. انقر على "Advanced" ثم "Proceed to localhost".

### مشكلة: Facebook لا يزال يرفض الاتصال
1. تأكد من تحديث إعدادات Facebook OAuth
2. تأكد من استخدام `https://localhost:5001`
3. امسح ذاكرة التخزين المؤقت للمتصفح

## الخلاصة

بعد اتباع هذه الخطوات:
✅ سيعمل Facebook Login بدون مشاكل  
✅ سيكون الاتصال آمناً (HTTPS)  
✅ سيتوافق التطبيق مع متطلبات Facebook الأمنية  

## الدعم
إذا واجهت أي مشاكل، راجع:
- [META_QUICK_SETUP.md](backend/META_QUICK_SETUP.md)
- [SOCIAL_AUTH_SETUP.md](backend/SOCIAL_AUTH_SETUP.md)
- [FACEBOOK_LOGIN_SETUP_GUIDE.md](FACEBOOK_LOGIN_SETUP_GUIDE.md)
