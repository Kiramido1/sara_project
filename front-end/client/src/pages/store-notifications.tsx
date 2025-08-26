import { Bell, AlertTriangle, Clock, MessageCircle, User } from "lucide-react";

const notifications = [
  {
    id: 1,
    type: "unreplied",
    message: "رسالة من عميل منذ 3 ساعات لم يتم الرد عليها.",
    customer: "أحمد محمد",
    time: "منذ 3 ساعات"
  },
  {
    id: 2,
    type: "unreplied",
    message: "رسالة من عميل منذ 1 ساعة لم يتم الرد عليها.",
    customer: "سارة علي",
    time: "منذ 1 ساعة"
  },
  {
    id: 3,
    type: "strange",
    message: "رسالة تحتوي على كلمات غير معتادة: 'أريد التحدث مع المدير فوراً'",
    customer: "محمد عبد الله",
    time: "منذ 10 دقائق"
  },
  {
    id: 4,
    type: "strange",
    message: "رسالة تحتاج تدخل بشري: 'سياسة الإرجاع غير واضحة'",
    customer: "Fatma Ahmed",
    time: "منذ 5 دقائق"
  }
];

export default function StoreNotifications() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Bell className="w-6 h-6 text-blue-500" /> الإشعارات والتنبيهات
        </h1>
        <p className="text-muted-foreground mb-2 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-yellow-400" />
          تنبيهات للرسائل غير المردّ عليها أو الرسائل التي تحتاج تدخل بشري.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        {notifications.map(n => (
          <div key={n.id} className={`glass-card bg-white/40 border-0 backdrop-blur px-4 py-4 rounded-xl flex items-center gap-4 shadow-md ${n.type === 'strange' ? 'border-l-4 border-yellow-400' : 'border-l-4 border-blue-400'}`}>
            <div className="flex items-center gap-2">
              {n.type === 'unreplied' ? (
                <Clock className="w-5 h-5 text-blue-500" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
              )}
              <span className="text-base text-foreground font-medium">{n.message}</span>
            </div>
            <div className="flex-1" />
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-muted-foreground">{n.customer}</span>
              <MessageCircle className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-gray-500">{n.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 