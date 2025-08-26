import { useState } from "react";
import { Users, User, MessageCircle, Flame, CheckCircle, Clock, ArrowRight } from "lucide-react";

const categories = [
  { key: "interested", label: "مهتم (تواصل أولي)", color: "bg-blue-100 text-blue-800" },
  { key: "hot", label: "ساخن (طلب تسعيرة)", color: "bg-red-100 text-red-800" },
  { key: "negotiating", label: "جاري الإقناع (يحتاج متابعة)", color: "bg-yellow-100 text-yellow-800" },
  { key: "sold", label: "تم البيع (بيع ناجح)", color: "bg-green-100 text-green-800" },
];

const initialCustomers = [
  { id: 1, name: "أحمد محمد", category: "interested", lastContact: "منذ 3 أيام", notes: "استفسار عن المنتج" },
  { id: 2, name: "سارة علي", category: "hot", lastContact: "اليوم", notes: "طلب تسعيرة" },
  { id: 3, name: "محمد عبد الله", category: "negotiating", lastContact: "منذ يوم", notes: "يريد خصم إضافي" },
  { id: 4, name: "Fatma Ahmed", category: "sold", lastContact: "منذ ساعة", notes: "تم البيع بنجاح" },
];

export default function StoreCustomers() {
  const [customers, setCustomers] = useState(initialCustomers);

  const handleChangeCategory = (id: number, cat: string) => setCustomers(customers.map(c => c.id === id ? { ...c, category: cat } : c));

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Users className="w-6 h-6 text-blue-500" /> تصنيف العملاء
        </h1>
        <p className="text-muted-foreground mb-2">صنّف عملاءك حسب درجة الاهتمام وسهّل المتابعة وتحويلهم إلى مبيعات ناجحة.</p>
      </div>
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 flex flex-col gap-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2"><User className="w-5 h-5 text-blue-400" /> قائمة العملاء</h2>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-right text-muted-foreground">
              <th className="p-3">اسم العميل</th>
              <th className="p-3">التصنيف</th>
              <th className="p-3">آخر تواصل</th>
              <th className="p-3">ملاحظات</th>
              <th className="p-3">تغيير التصنيف</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id} className="border-b border-white/20">
                <td className="p-2 font-bold text-foreground flex items-center gap-2"><User className="w-4 h-4 text-blue-400" /> {c.name}</td>
                <td className="p-2">
                  <span className={`px-3 py-1 rounded-xl text-xs font-bold ${categories.find(cat => cat.key === c.category)?.color}`}>{categories.find(cat => cat.key === c.category)?.label}</span>
                </td>
                <td className="p-2 flex items-center gap-1"><Clock className="w-4 h-4 text-gray-400" /> {c.lastContact}</td>
                <td className="p-2">{c.notes}</td>
                <td className="p-2">
                  <select value={c.category} onChange={e => handleChangeCategory(c.id, e.target.value)} className="glass-card bg-white/50 border-0 px-2 py-1 rounded">
                    {categories.map(cat => <option key={cat.key} value={cat.key}>{cat.label}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
} 