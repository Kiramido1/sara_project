import { useState } from "react";
import { BookOpen, Plus, Edit, Trash2, Save, XCircle, Sparkles } from "lucide-react";

const initialData = [
  { id: 1, type: "سياسة الإرجاع", content: "يمكنك إرجاع المنتج خلال 14 يوم من الاستلام بشرط أن يكون بحالته الأصلية." },
  { id: 2, type: "شروط التوصيل", content: "التوصيل خلال 2-5 أيام عمل داخل المملكة. الشحن مجاني للطلبات فوق 200 ريال." },
  { id: 3, type: "رد شائع", content: "نعم المنتج متوفر حالياً!" },
  { id: 4, type: "رد شائع", content: "نعتذر عن التأخير، سنعوضك في الطلب القادم." },
];

const types = ["سياسة الإرجاع", "شروط التوصيل", "رد شائع"];

export default function StoreKnowledgeBase() {
  const [items, setItems] = useState(initialData);
  const [newItem, setNewItem] = useState({ type: types[0], content: "" });
  const [editId, setEditId] = useState<number|null>(null);
  const [editContent, setEditContent] = useState("");

  const handleAdd = () => {
    if (!newItem.content.trim()) return;
    setItems([...items, { id: Date.now(), ...newItem }]);
    setNewItem({ type: types[0], content: "" });
  };
  const handleDelete = (id: number) => setItems(items.filter(i => i.id !== id));
  const handleEdit = (id: number, content: string) => { setEditId(id); setEditContent(content); };
  const handleEditSave = (id: number) => {
    setItems(items.map(i => i.id === id ? { ...i, content: editContent } : i));
    setEditId(null); setEditContent("");
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-500" /> قاعدة المعرفة والردود الجاهزة
        </h1>
        <p className="text-muted-foreground mb-2 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          أضف سياسات متجرك، الردود الشائعة، شروط التوصيل والإرجاع. الذكاء الاصطناعي يتعلم منها لتحسين الدقة.
        </p>
        <div className="flex flex-col md:flex-row gap-2 mb-4">
          <select value={newItem.type} onChange={e => setNewItem({ ...newItem, type: e.target.value })} className="glass-card bg-white/50 border-0 px-3 py-2 rounded-xl text-sm">
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
          <input
            className="glass-card flex-1 px-3 py-2 rounded-xl border-0 bg-white/50 focus:outline-none text-sm"
            placeholder="اكتب المحتوى..."
            value={newItem.content}
            onChange={e => setNewItem({ ...newItem, content: e.target.value })}
            onKeyDown={e => { if (e.key === 'Enter') handleAdd(); }}
          />
          <button className="glass-card px-4 py-2 rounded-xl bg-blue-500 text-white font-bold border-0 flex items-center gap-1" onClick={handleAdd}>
            <Plus className="w-4 h-4" /> إضافة
          </button>
        </div>
      </div>
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 flex flex-col gap-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-400" /> قائمة السياسات والردود الجاهزة
        </h2>
        {items.length === 0 && <div className="text-center text-muted-foreground">لا توجد بيانات بعد.</div>}
        {items.map(item => (
          <div key={item.id} className="glass-card bg-white/40 border-0 backdrop-blur px-4 py-3 rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-blue-700">{item.type}</span>
              {editId === item.id ? (
                <input
                  className="glass-card px-2 py-1 rounded border-0 bg-white/60 text-sm"
                  value={editContent}
                  onChange={e => setEditContent(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') handleEditSave(item.id); }}
                  autoFocus
                />
              ) : (
                <span className="text-sm text-foreground">{item.content}</span>
              )}
            </div>
            <div className="flex gap-2">
              {editId === item.id ? (
                <>
                  <button className="glass-card bg-green-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleEditSave(item.id)}><Save className="w-4 h-4" /> حفظ</button>
                  <button className="glass-card bg-red-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => { setEditId(null); setEditContent(""); }}><XCircle className="w-4 h-4" /> إلغاء</button>
                </>
              ) : (
                <>
                  <button className="glass-card bg-yellow-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleEdit(item.id, item.content)}><Edit className="w-4 h-4" /> تعديل</button>
                  <button className="glass-card bg-red-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleDelete(item.id)}><Trash2 className="w-4 h-4" /> حذف</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 