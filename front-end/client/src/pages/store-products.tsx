import { useState } from "react";
import { Store, Edit, Save, XCircle, AlertTriangle, CheckCircle, Truck, RefreshCw, ShieldCheck, Image } from "lucide-react";

const initialProducts = [
  { id: 1, name: "سماعة بلوتوث", img: "https://via.placeholder.com/60x60?text=BT", price: 150, discount: 10, qty: 3, minQty: 5, available: true },
  { id: 2, name: "ساعة ذكية", img: "https://via.placeholder.com/60x60?text=Watch", price: 350, discount: 0, qty: 12, minQty: 5, available: true },
  { id: 3, name: "شاحن سريع", img: "https://via.placeholder.com/60x60?text=Charger", price: 80, discount: 5, qty: 0, minQty: 2, available: false },
];

export default function StoreProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [editId, setEditId] = useState<number|null>(null);
  const [editData, setEditData] = useState<any>({});
  const [policies, setPolicies] = useState({ warranty: "سنة كاملة ضد العيوب", return: "استرجاع خلال 14 يوم", freeShipping: true });

  const handleEdit = (p: any) => { setEditId(p.id); setEditData({ ...p }); };
  const handleSave = (id: number) => {
    setProducts(products.map(p => p.id === id ? { ...editData, id } : p));
    setEditId(null); setEditData({});
  };
  const handleCancel = () => { setEditId(null); setEditData({}); };

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Store className="w-6 h-6 text-blue-500" /> إدارة المنتجات
        </h1>
        <p className="text-muted-foreground mb-2">جدول المنتجات مع تنبيه عند الحد الأدنى للمخزون وإعداد سياسات الضمان والاسترجاع والتوصيل.</p>
      </div>
      {/* تنبيهات المخزون */}
      {products.some(p => p.qty <= p.minQty) && (
        <div className="glass-card bg-yellow-100/40 border-0 backdrop-blur rounded-xl p-4 mb-6 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <span className="text-yellow-900 font-bold">تنبيه:</span>
          <span className="text-yellow-900">هناك منتجات وصلت إلى الحد الأدنى للمخزون أو نفدت الكمية!</span>
        </div>
      )}
      {/* جدول المنتجات */}
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-0 overflow-x-auto mb-8">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-right text-muted-foreground">
              <th className="p-3">الصورة</th>
              <th className="p-3">اسم المنتج</th>
              <th className="p-3">السعر (ر.س)</th>
              <th className="p-3">الخصم (%)</th>
              <th className="p-3">الكمية</th>
              <th className="p-3">الحالة</th>
              <th className="p-3">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-white/20">
                <td className="p-2"><img src={p.img} alt={p.name} className="w-12 h-12 rounded-xl object-cover border border-white/40" /></td>
                <td className="p-2 font-bold text-foreground">{p.name}</td>
                <td className="p-2">
                  {editId === p.id ? (
                    <input type="number" value={editData.price} onChange={e => setEditData({ ...editData, price: +e.target.value })} className="glass-card bg-white/50 border-0 px-2 py-1 rounded w-20" />
                  ) : (
                    <span>{p.price}</span>
                  )}
                </td>
                <td className="p-2">
                  {editId === p.id ? (
                    <input type="number" value={editData.discount} onChange={e => setEditData({ ...editData, discount: +e.target.value })} className="glass-card bg-white/50 border-0 px-2 py-1 rounded w-16" />
                  ) : (
                    <span>{p.discount}</span>
                  )}
                </td>
                <td className="p-2">
                  {editId === p.id ? (
                    <input type="number" value={editData.qty} onChange={e => setEditData({ ...editData, qty: +e.target.value })} className="glass-card bg-white/50 border-0 px-2 py-1 rounded w-16" />
                  ) : (
                    <span className={p.qty <= p.minQty ? "text-red-600 font-bold" : ""}>{p.qty}</span>
                  )}
                </td>
                <td className="p-2">
                  {editId === p.id ? (
                    <select value={editData.available ? "1" : "0"} onChange={e => setEditData({ ...editData, available: e.target.value === "1" })} className="glass-card bg-white/50 border-0 px-2 py-1 rounded">
                      <option value="1">متاح</option>
                      <option value="0">غير متاح</option>
                    </select>
                  ) : (
                    p.available ? <span className="text-green-600 font-bold flex items-center gap-1"><CheckCircle className="w-4 h-4" /> متاح</span> : <span className="text-gray-400 font-bold">غير متاح</span>
                  )}
                </td>
                <td className="p-2">
                  {editId === p.id ? (
                    <>
                      <button className="glass-card bg-green-100/40 border-0 px-2 py-1 rounded text-xs mr-1" onClick={() => handleSave(p.id)}><Save className="w-4 h-4" /> حفظ</button>
                      <button className="glass-card bg-red-100/40 border-0 px-2 py-1 rounded text-xs" onClick={handleCancel}><XCircle className="w-4 h-4" /> إلغاء</button>
                    </>
                  ) : (
                    <button className="glass-card bg-yellow-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleEdit(p)}><Edit className="w-4 h-4" /> تعديل</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* إعداد السياسات */}
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 flex flex-col gap-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-green-500" /> إعداد السياسات
        </h2>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-sm font-bold text-foreground flex items-center gap-1"><RefreshCw className="w-4 h-4 text-blue-400" /> سياسة الاسترجاع</label>
            <input type="text" value={policies.return} onChange={e => setPolicies({ ...policies, return: e.target.value })} className="glass-card bg-white/50 border-0 px-3 py-2 rounded-xl" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-sm font-bold text-foreground flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-green-400" /> سياسة الضمان</label>
            <input type="text" value={policies.warranty} onChange={e => setPolicies({ ...policies, warranty: e.target.value })} className="glass-card bg-white/50 border-0 px-3 py-2 rounded-xl" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-sm font-bold text-foreground flex items-center gap-1"><Truck className="w-4 h-4 text-purple-400" /> توصيل مجاني</label>
            <select value={policies.freeShipping ? "1" : "0"} onChange={e => setPolicies({ ...policies, freeShipping: e.target.value === "1" })} className="glass-card bg-white/50 border-0 px-3 py-2 rounded-xl">
              <option value="1">متاح</option>
              <option value="0">غير متاح</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
} 