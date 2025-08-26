# 🚀 حل سريع لمشكلة Facebook HTTPS

## المشكلة
Facebook يرفض الاتصال لأن التطبيق يعمل على HTTP (غير آمن).

## الحل السريع (3 خطوات)

### 1️⃣ إنشاء شهادات SSL
```bash
cd backend

# على Windows (PowerShell كمدير):
.\setup-ssl.ps1

# على Linux/macOS:
./setup-ssl.sh

# أو باستخدام npm:
npm run generate-ssl
```

### 2️⃣ تشغيل الخادم مع HTTPS
```bash
npm run dev:https
```

### 3️⃣ تحديث إعدادات Facebook
في [Facebook Developers](https://developers.facebook.com):
- أضف `https://localhost:5001` إلى **Valid OAuth Redirect URIs**
- أضف `https://localhost:5001` إلى **App Domains**

## النتيجة
✅ سيعمل Facebook Login بدون مشاكل  
✅ سيكون الاتصال آمناً (HTTPS)  

## ملاحظة مهمة
عند فتح `https://localhost:5001`:
1. ستظهر رسالة تحذير أمنية
2. انقر على **Advanced**
3. انقر على **Proceed to localhost (unsafe)**

---

**للمزيد من التفاصيل:** راجع [HTTPS_SETUP_GUIDE.md](HTTPS_SETUP_GUIDE.md)
