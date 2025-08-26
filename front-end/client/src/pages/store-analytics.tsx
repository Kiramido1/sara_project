import { useState } from "react";
import { BarChart3, MessageSquare, Users, Star, Clock, TrendingUp, PieChart, AlertTriangle, Smile, Frown, Meh, ThumbsUp, ThumbsDown } from "lucide-react";

const statsData = {
  day: {
    messages: 120,
    comments: 30,
    avgResponse: 2.1,
    autoReply: 70,
    manualReply: 30,
    satisfaction: 4.5,
    frequentWords: [
      { word: "تأخير", count: 3 },
      { word: "خصم", count: 2 },
      { word: "إرجاع", count: 1 },
      { word: "شحن مجاني", count: 2 },
      { word: "مشكلة", count: 1 },
    ],
    supportPerformance: [
      { platform: "Facebook", value: 80 },
      { platform: "Instagram", value: 60 },
    ],
    messageTypes: [
      { type: "استفسار", value: 65 },
      { type: "شكوى", value: 20 },
      { type: "طلب", value: 15 },
    ],
    peakHours: [
      { hour: "10ص", value: 2 },
      { hour: "12ظ", value: 6 },
      { hour: "2م", value: 10 },
      { hour: "4م", value: 12 },
      { hour: "6م", value: 8 },
      { hour: "8م", value: 4 },
    ],
  },
  week: {
    messages: 1247,
    comments: 312,
    avgResponse: 2.5,
    autoReply: 68,
    manualReply: 32,
    satisfaction: 4.3,
    frequentWords: [
      { word: "تأخير", count: 23 },
      { word: "خصم", count: 18 },
      { word: "إرجاع", count: 15 },
      { word: "شحن مجاني", count: 12 },
      { word: "مشكلة", count: 9 },
    ],
    supportPerformance: [
      { platform: "Facebook", value: 78 },
      { platform: "Instagram", value: 65 },
    ],
    messageTypes: [
      { type: "استفسار", value: 60 },
      { type: "شكوى", value: 25 },
      { type: "طلب", value: 15 },
    ],
    peakHours: [
      { hour: "10ص", value: 12 },
      { hour: "12ظ", value: 18 },
      { hour: "2م", value: 25 },
      { hour: "4م", value: 30 },
      { hour: "6م", value: 22 },
      { hour: "8م", value: 15 },
    ],
  },
  month: {
    messages: 5120,
    comments: 1100,
    avgResponse: 2.9,
    autoReply: 65,
    manualReply: 35,
    satisfaction: 4.1,
    frequentWords: [
      { word: "تأخير", count: 80 },
      { word: "خصم", count: 60 },
      { word: "إرجاع", count: 40 },
      { word: "شحن مجاني", count: 35 },
      { word: "مشكلة", count: 28 },
    ],
    supportPerformance: [
      { platform: "Facebook", value: 75 },
      { platform: "Instagram", value: 68 },
    ],
    messageTypes: [
      { type: "استفسار", value: 58 },
      { type: "شكوى", value: 28 },
      { type: "طلب", value: 14 },
    ],
    peakHours: [
      { hour: "10ص", value: 40 },
      { hour: "12ظ", value: 60 },
      { hour: "2م", value: 80 },
      { hour: "4م", value: 100 },
      { hour: "6م", value: 70 },
      { hour: "8م", value: 50 },
    ],
  },
};

export default function StoreAnalyticsDashboard() {
  const [reportRange, setReportRange] = useState<"day"|"week"|"month">("week");
  const [avgResponse, setAvgResponse] = useState(statsData[reportRange].avgResponse);
  const stats = statsData[reportRange];

  // تحديث متوسط الاستجابة عند تغيير الفترة
  const handleRangeChange = (val: "day"|"week"|"month") => {
    setReportRange(val);
    setAvgResponse(statsData[val].avgResponse);
  };

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="glass-card bg-gradient-to-br from-white/40 to-white/10 border-0 backdrop-blur rounded-2xl p-8 mb-10 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h1 className="text-3xl font-extrabold flex items-center gap-3 text-foreground">
            <BarChart3 className="w-8 h-8 text-blue-500" /> لوحة تحكم المتجر
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">الفترة الزمنية:</span>
            <button onClick={() => handleRangeChange("day")} className={`glass-card px-3 py-1 rounded-xl border-0 font-bold transition ${reportRange==="day"?"bg-blue-500/80 text-white scale-105 shadow-lg":"bg-white/30 text-blue-900 hover:scale-105"}`}>يومي</button>
            <button onClick={() => handleRangeChange("week")} className={`glass-card px-3 py-1 rounded-xl border-0 font-bold transition ${reportRange==="week"?"bg-blue-500/80 text-white scale-105 shadow-lg":"bg-white/30 text-blue-900 hover:scale-105"}`}>أسبوعي</button>
            <button onClick={() => handleRangeChange("month")} className={`glass-card px-3 py-1 rounded-xl border-0 font-bold transition ${reportRange==="month"?"bg-blue-500/80 text-white scale-105 shadow-lg":"bg-white/30 text-blue-900 hover:scale-105"}`}>شهري</button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="glass-card bg-gradient-to-br from-blue-100/60 to-white/10 border-0 backdrop-blur rounded-2xl p-6 flex flex-col items-center shadow-lg hover:scale-105 transition">
            <MessageSquare className="w-8 h-8 text-blue-500 mb-2" />
            <span className="text-3xl font-extrabold text-blue-700">{stats.messages}</span>
            <span className="text-base text-muted-foreground">عدد الرسائل</span>
          </div>
          <div className="glass-card bg-gradient-to-br from-pink-100/60 to-white/10 border-0 backdrop-blur rounded-2xl p-6 flex flex-col items-center shadow-lg hover:scale-105 transition">
            <Users className="w-8 h-8 text-pink-500 mb-2" />
            <span className="text-3xl font-extrabold text-pink-700">{stats.comments}</span>
            <span className="text-base text-muted-foreground">عدد التعليقات</span>
          </div>
          <div className="glass-card bg-gradient-to-br from-purple-100/60 to-white/10 border-0 backdrop-blur rounded-2xl p-6 flex flex-col items-center shadow-lg hover:scale-105 transition">
            <Clock className="w-8 h-8 text-purple-500 mb-2" />
            <input type="number" step="0.1" min="0" value={avgResponse} onChange={e => setAvgResponse(Number(e.target.value))} className="glass-card bg-white/60 border-0 px-2 py-1 rounded text-center font-bold text-lg w-20 mx-auto mb-1" />
            <span className="text-base text-muted-foreground">متوسط وقت الاستجابة (دقيقة)</span>
          </div>
          <div className="glass-card bg-gradient-to-br from-green-100/60 to-white/10 border-0 backdrop-blur rounded-2xl p-6 flex flex-col items-center shadow-lg hover:scale-105 transition">
            <TrendingUp className="w-8 h-8 text-green-500 mb-2" />
            <span className="text-lg font-bold text-green-700">{stats.autoReply}% آلي</span>
            <span className="text-lg font-bold text-yellow-700">{stats.manualReply}% يدوي</span>
            <span className="text-base text-muted-foreground">نسبة الرد الآلي/اليدوي</span>
          </div>
        </div>
        <div className="flex items-center gap-2 mb-6">
          <Star className="w-6 h-6 text-yellow-400" />
          <span className="text-lg text-muted-foreground">تقييم رضا العملاء:</span>
          {[1,2,3,4,5].map(i => (
            <Star key={i} className={`w-6 h-6 ${i <= Math.round(stats.satisfaction) ? 'text-yellow-400' : 'text-gray-300'}`} />
          ))}
          <span className="text-lg font-bold text-yellow-600">{stats.satisfaction.toFixed(1)}</span>
        </div>
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <span className="text-base text-muted-foreground">الكلمات والشكاوى المتكررة:</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {stats.frequentWords.map(w => (
              <span key={w.word} className="glass-card bg-gradient-to-br from-blue-100/60 to-white/10 border-0 backdrop-blur px-3 py-1 rounded-xl text-base font-medium shadow">{w.word} <span className="text-blue-600 font-bold">({w.count})</span></span>
            ))}
          </div>
        </div>
        <hr className="my-8 border-white/30" />
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-5 h-5 text-purple-400" />
            <span className="text-base text-muted-foreground">التقارير والرسوم البيانية:</span>
          </div>
          <div className="glass-card bg-gradient-to-br from-blue-100/40 to-white/10 border-0 backdrop-blur rounded-2xl p-6 flex flex-col items-center shadow-lg">
            <div className="w-full h-36 flex items-end gap-3">
              {stats.peakHours.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="w-7 rounded-t-2xl bg-gradient-to-t from-blue-400 to-blue-200 shadow-md" style={{ height: `${h.value * 4}px` }}></div>
                  <span className="text-xs text-muted-foreground mt-1">{h.hour}</span>
                </div>
              ))}
            </div>
            <span className="text-xs text-muted-foreground mt-3">عدد الرسائل في أوقات الذروة</span>
          </div>
        </div>
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <Smile className="w-5 h-5 text-green-400" />
            <span className="text-base text-muted-foreground">أداء الدعم حسب المنصة:</span>
          </div>
          <div className="flex gap-4 mt-2">
            {stats.supportPerformance.map(p => (
              <div key={p.platform} className="glass-card bg-gradient-to-br from-green-100/60 to-white/10 border-0 backdrop-blur px-6 py-4 rounded-2xl flex flex-col items-center shadow">
                <span className="font-bold text-blue-700 text-lg">{p.platform}</span>
                <span className="text-xl font-bold text-green-600">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-5 h-5 text-blue-400" />
            <span className="text-base text-muted-foreground">تصنيف الرسائل:</span>
          </div>
          <div className="flex gap-4 mt-2">
            {stats.messageTypes.map(t => (
              <div key={t.type} className="glass-card bg-gradient-to-br from-purple-100/60 to-white/10 border-0 backdrop-blur px-6 py-4 rounded-2xl flex flex-col items-center shadow">
                <span className="font-bold text-purple-700 text-lg">{t.type}</span>
                <span className="text-xl font-bold text-blue-600">{t.value}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-purple-400" />
            <span className="text-base text-muted-foreground">أوقات الذروة وضغط العملاء:</span>
          </div>
          <div className="glass-card bg-gradient-to-br from-pink-100/40 to-white/10 border-0 backdrop-blur rounded-2xl p-6 flex flex-col items-center mt-2 shadow-lg">
            <div className="w-full h-28 flex items-end gap-3">
              {stats.peakHours.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="w-5 rounded-t-2xl bg-gradient-to-t from-pink-400 to-pink-200 shadow-md" style={{ height: `${h.value * 4}px` }}></div>
                  <span className="text-xs text-muted-foreground mt-1">{h.hour}</span>
                </div>
              ))}
            </div>
            <span className="text-xs text-muted-foreground mt-3">عدد الرسائل في كل ساعة</span>
          </div>
        </div>
      </div>
    </div>
  );
} 