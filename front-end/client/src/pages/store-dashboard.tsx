
import { useParams } from "react-router-dom";
import { useLanguage } from "@/hooks/use-language";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Store, Users, MessageSquare, TrendingUp, Calendar, MapPin } from "lucide-react";
import { useState } from "react";
import { SocialStatusCard } from "@/components/ui/social-status-card";

export default function StoreDashboard() {
  const { id } = useParams();
  const { t } = useLanguage();
  // تحقق من الدور
  const userRole = typeof window !== 'undefined' ? localStorage.getItem('userRole') : null;

  // Mock store data
  const store = {
    id: parseInt(id || "1"),
    name: "متجر الإلكترونيات الحديثة",
    owner: "أحمد محمد",
    city: "الرياض",
    status: "active",
    subscriptionType: "premium",
    registrationDate: "2024-01-15",
    expiresAt: "2024-12-31"
  };

  const stats = [
    {
      title: "إجمالي الرسائل",
      value: "1,247",
      icon: MessageSquare,
      color: "from-blue-500 to-blue-600",
      change: "+12%"
    },
    {
      title: "العملاء النشطين",
      value: "342",
      icon: Users,
      color: "from-green-500 to-green-600",
      change: "+8%"
    },
    {
      title: "معدل الاستجابة",
      value: "94%",
      icon: TrendingUp,
      color: "from-purple-500 to-purple-600",
      change: "+5%"
    }
  ];

  // معلومات الربط (state أعلى الكومبوننت)
  const [apiKey, setApiKey] = useState('fb_1234_5678_90abcdef');
  const [accessToken, setAccessToken] = useState('IGQWERTY09876TOKEN');
  const [webhook, setWebhook] = useState('https://yourstore.com/webhook');
  const [edit, setEdit] = useState({ apiKey: false, accessToken: false, webhook: false });
  const [temp, setTemp] = useState({ apiKey: apiKey, accessToken: accessToken, webhook: webhook });
  const handleSave = (field: string) => {
    if (field === 'apiKey') { setApiKey(temp.apiKey); setEdit({ ...edit, apiKey: false }); }
    if (field === 'accessToken') { setAccessToken(temp.accessToken); setEdit({ ...edit, accessToken: false }); }
    if (field === 'webhook') { setWebhook(temp.webhook); setEdit({ ...edit, webhook: false }); }
  };

  return (
    <div className="space-y-6">
      {/* قسم حالة ربط الحسابات */}
      {userRole === 'store_owner' && (
        <SocialStatusCard className="mb-6" />
      )}

      {/* قسم التكامل مع المنصات لصاحب المتجر فقط */}
      {userRole === 'store_owner' && (
        <div className="glass-card bg-white/30 border-0 backdrop-blur flex flex-col gap-2 p-4 rounded-2xl">
          <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="14" fill="#E1306C"/><path d="M19.5 8.5h-11A2.5 2.5 0 0 0 6 11v6a2.5 2.5 0 0 0 2.5 2.5h11A2.5 2.5 0 0 0 22 17V11a2.5 2.5 0 0 0-2.5-2.5zm-5.5 7.5a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4-4.25a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z" fill="#fff"/></svg>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="14" fill="#1877F2"/><path d="M19.5 8.5h-2A2.5 2.5 0 0 0 15 11v1.5h-1.5V15H15v6h3v-6h2l.5-2.5h-2.5V11a.5.5 0 0 1 .5-.5h2V8.5z" fill="#fff"/></svg>
            التكامل مع Instagram / Facebook
          </h2>
          <p className="text-muted-foreground text-lg mb-4">
            قم بربط متجرك مع فيسبوك وانستجرام لسحب الرسائل والتعليقات تلقائيًا إلى واجهة موحدة داخل التطبيق.
          </p>
          {/* معلومات الربط (قابلة للتعديل) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* API Key */}
            <div className="glass-card bg-white/30 border-0 backdrop-blur flex flex-col gap-2 p-4 rounded-2xl">
              <span className="text-xs text-muted-foreground">API Key</span>
              <div className="flex items-center gap-2">
                {edit.apiKey ? (
                  <input type="text" value={temp.apiKey} onChange={e => setTemp({ ...temp, apiKey: e.target.value })} className="glass-card bg-white/50 border-0 px-2 py-1 rounded font-mono text-sm flex-1" />
                ) : (
                  <span className="font-mono text-sm select-all">{apiKey}</span>
                )}
                {edit.apiKey ? (
                  <button className="glass-card bg-green-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleSave('apiKey')}>حفظ</button>
                ) : (
                  <button className="glass-card bg-blue-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => { setEdit({ ...edit, apiKey: true }); setTemp({ ...temp, apiKey }); }}>تعديل</button>
                )}
                <button className="glass-card bg-white/20 border-0 px-2 py-1 rounded text-xs" onClick={() => navigator.clipboard.writeText(apiKey)}>نسخ</button>
              </div>
            </div>
            {/* Access Token */}
            <div className="glass-card bg-white/30 border-0 backdrop-blur flex flex-col gap-2 p-4 rounded-2xl">
              <span className="text-xs text-muted-foreground">Access Token</span>
              <div className="flex items-center gap-2">
                {edit.accessToken ? (
                  <input type="text" value={temp.accessToken} onChange={e => setTemp({ ...temp, accessToken: e.target.value })} className="glass-card bg-white/50 border-0 px-2 py-1 rounded font-mono text-sm flex-1" />
                ) : (
                  <span className="font-mono text-sm select-all">{accessToken}</span>
                )}
                {edit.accessToken ? (
                  <button className="glass-card bg-green-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleSave('accessToken')}>حفظ</button>
                ) : (
                  <button className="glass-card bg-blue-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => { setEdit({ ...edit, accessToken: true }); setTemp({ ...temp, accessToken }); }}>تعديل</button>
                )}
                <button className="glass-card bg-white/20 border-0 px-2 py-1 rounded text-xs" onClick={() => navigator.clipboard.writeText(accessToken)}>نسخ</button>
              </div>
            </div>
            {/* Webhook */}
            <div className="glass-card bg-white/30 border-0 backdrop-blur flex flex-col gap-2 p-4 rounded-2xl">
              <span className="text-xs text-muted-foreground">Webhook URL</span>
              <div className="flex items-center gap-2">
                {edit.webhook ? (
                  <input type="text" value={temp.webhook} onChange={e => setTemp({ ...temp, webhook: e.target.value })} className="glass-card bg-white/50 border-0 px-2 py-1 rounded font-mono text-sm flex-1" />
                ) : (
                  <span className="font-mono text-sm select-all">{webhook}</span>
                )}
                {edit.webhook ? (
                  <button className="glass-card bg-green-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleSave('webhook')}>حفظ</button>
                ) : (
                  <button className="glass-card bg-blue-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => { setEdit({ ...edit, webhook: true }); setTemp({ ...temp, webhook }); }}>تعديل</button>
                )}
                <button className="glass-card bg-white/20 border-0 px-2 py-1 rounded text-xs" onClick={() => navigator.clipboard.writeText(webhook)}>نسخ</button>
              </div>
            </div>
          </div>
          {/* إحصائيات سريعة */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-4 flex flex-col items-center">
              <span className="text-2xl font-bold text-blue-700">48</span>
              <span className="text-sm text-muted-foreground">عدد الرسائل</span>
            </div>
            <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-4 flex flex-col items-center">
              <span className="text-2xl font-bold text-pink-700">17</span>
              <span className="text-sm text-muted-foreground">عدد التعليقات</span>
            </div>
            <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-4 flex flex-col items-center">
              <span className="text-xs text-muted-foreground">آخر رسالة</span>
              <span className="text-base font-semibold">"هل المنتج متوفر؟"</span>
              <span className="text-xs text-gray-400">منذ 10 دقائق</span>
            </div>
            <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-4 flex flex-col items-center">
              <span className="text-xs text-muted-foreground">آخر تعليق</span>
              <span className="text-base font-semibold">"ممتاز 👏"</span>
              <span className="text-xs text-gray-400">منذ 5 دقائق</span>
            </div>
          </div>
          {/* جدول الرسائل والتعليقات */}
          <div className="overflow-x-auto rounded-2xl">
            <table className="min-w-full glass-card bg-white/30 border-0 backdrop-blur rounded-2xl">
              <thead>
                <tr className="text-left text-sm text-muted-foreground">
                  <th className="p-3">المرسل</th>
                  <th className="p-3">المنصة</th>
                  <th className="p-3">النوع</th>
                  <th className="p-3">المحتوى</th>
                  <th className="p-3">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {/* بيانات وهمية */}
                <tr className="border-b border-white/20">
                  <td className="p-3">أحمد محمد</td>
                  <td className="p-3 flex items-center gap-1"><svg width="16" height="16" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="14" fill="#1877F2"/></svg> Facebook</td>
                  <td className="p-3">رسالة</td>
                  <td className="p-3">هل المنتج متوفر؟</td>
                  <td className="p-3">منذ 10 دقائق</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="p-3">سارة علي</td>
                  <td className="p-3 flex items-center gap-1"><svg width="16" height="16" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="14" fill="#E1306C"/></svg> Instagram</td>
                  <td className="p-3">تعليق</td>
                  <td className="p-3">ممتاز 👏</td>
                  <td className="p-3">منذ 5 دقائق</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="p-3">محمد عبد الله</td>
                  <td className="p-3 flex items-center gap-1"><svg width="16" height="16" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="14" fill="#1877F2"/></svg> Facebook</td>
                  <td className="p-3">تعليق</td>
                  <td className="p-3">خدمة ممتازة</td>
                  <td className="p-3">منذ 1 ساعة</td>
                </tr>
                <tr>
                  <td className="p-3">Fatma Ahmed</td>
                  <td className="p-3 flex items-center gap-1"><svg width="16" height="16" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="14" fill="#E1306C"/></svg> Instagram</td>
                  <td className="p-3">رسالة</td>
                  <td className="p-3">هل يوجد خصم؟</td>
                  <td className="p-3">منذ 2 ساعة</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
      {/* Store Header */}
      <div className="glass-card bg-white/60 border-0 backdrop-blur-sm flex flex-col gap-2 p-4 rounded-2xl">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Store className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{store.name}</h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {store.owner}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {store.city}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {store.registrationDate}
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <Badge className="bg-green-100 text-green-800 mb-2">
              {t(store.status)}
            </Badge>
            <div className="text-sm text-muted-foreground">
              {store.subscriptionType} • ينتهي في {store.expiresAt}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="glass-card border-0 bg-white/60 backdrop-blur-sm hover:bg-white/70 transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-green-600 mt-1">{stat.change} من الشهر الماضي</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* الرسائل الأخيرة */}
        <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6">
          <CardHeader>
            <CardTitle>الرسائل الأخيرة</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="glass-card bg-white/30 border-0 backdrop-blur flex items-center gap-3 p-3 rounded-2xl">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground">عميل {i + 1}</div>
                  <div className="text-xs text-muted-foreground">استفسار عن المنتج...</div>
                </div>
                <div className="text-xs text-muted-foreground">منذ {i + 1} ساعة</div>
              </div>
            ))}
          </CardContent>
        </div>
        {/* إحصائيات سريعة */}
        <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6">
          <CardHeader>
            <CardTitle>إحصائيات سريعة</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="glass-card bg-white/30 border-0 backdrop-blur flex justify-between items-center p-3 rounded-2xl">
              <span className="text-sm text-foreground">رسائل اليوم</span>
              <span className="font-bold text-blue-600">23</span>
            </div>
            <div className="glass-card bg-white/30 border-0 backdrop-blur flex justify-between items-center p-3 rounded-2xl">
              <span className="text-sm text-foreground">ردود الذكاء الاصطناعي</span>
              <span className="font-bold text-green-600">18</span>
            </div>
            <div className="glass-card bg-white/30 border-0 backdrop-blur flex justify-between items-center p-3 rounded-2xl">
              <span className="text-sm text-foreground">متوسط وقت الاستجابة</span>
              <span className="font-bold text-purple-600">2.5 دقيقة</span>
            </div>
          </CardContent>
        </div>
      </div>
    </div>
  );
}
