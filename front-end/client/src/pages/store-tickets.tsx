import { useState } from "react";
import { Ticket, Plus, User, Edit, Save, XCircle, Trash2, MessageCircle, CheckCircle, Loader2 } from "lucide-react";

const initialTickets = [
  { id: 1, subject: "استفسار عن حالة الطلب #1234", status: "مفتوحة", agent: "أحمد", notes: "تم التواصل مع العميل." },
  { id: 2, subject: "شكوى عن التأخير", status: "قيد المعالجة", agent: "سارة", notes: "بانتظار رد شركة الشحن." },
  { id: 3, subject: "طلب إرجاع منتج", status: "مغلقة", agent: "محمد", notes: "تم حل المشكلة وإرجاع المبلغ." },
];
const agents = ["أحمد", "سارة", "محمد", "دعم جديد"];
const statuses = ["مفتوحة", "قيد المعالجة", "مغلقة"];

export default function StoreTickets() {
  const [tickets, setTickets] = useState(initialTickets);
  const [newTicket, setNewTicket] = useState({ subject: "", agent: agents[0], status: statuses[0], notes: "" });
  const [editId, setEditId] = useState<number|null>(null);
  const [editNotes, setEditNotes] = useState("");

  const handleAdd = () => {
    if (!newTicket.subject.trim()) return;
    setTickets([{ id: Date.now(), ...newTicket }, ...tickets]);
    setNewTicket({ subject: "", agent: agents[0], status: statuses[0], notes: "" });
  };
  const handleDelete = (id: number) => setTickets(tickets.filter(t => t.id !== id));
  const handleEditNotes = (id: number, notes: string) => { setEditId(id); setEditNotes(notes); };
  const handleSaveNotes = (id: number) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, notes: editNotes } : t));
    setEditId(null); setEditNotes("");
  };
  const handleChangeAgent = (id: number, agent: string) => setTickets(tickets.map(t => t.id === id ? { ...t, agent } : t));
  const handleChangeStatus = (id: number, status: string) => setTickets(tickets.map(t => t.id === id ? { ...t, status } : t));

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Ticket className="w-6 h-6 text-blue-500" /> نظام التذاكر
        </h1>
        <p className="text-muted-foreground mb-2 flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-purple-400" />
          يمكنك تحويل المحادثات إلى تذاكر، وتعيينها لأعضاء فريق الدعم مع ملاحظات داخلية وتغيير الحالة.
        </p>
        <div className="flex flex-col md:flex-row gap-2 mb-4">
          <input
            className="glass-card flex-1 px-3 py-2 rounded-xl border-0 bg-white/50 focus:outline-none text-sm"
            placeholder="عنوان التذكرة أو ملخص المشكلة..."
            value={newTicket.subject}
            onChange={e => setNewTicket({ ...newTicket, subject: e.target.value })}
            onKeyDown={e => { if (e.key === 'Enter') handleAdd(); }}
          />
          <select value={newTicket.agent} onChange={e => setNewTicket({ ...newTicket, agent: e.target.value })} className="glass-card bg-white/50 border-0 px-3 py-2 rounded-xl text-sm">
            {agents.map(a => <option key={a}>{a}</option>)}
          </select>
          <button className="glass-card px-4 py-2 rounded-xl bg-blue-500 text-white font-bold border-0 flex items-center gap-1" onClick={handleAdd}>
            <Plus className="w-4 h-4" /> تحويل إلى تذكرة
          </button>
        </div>
      </div>
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 flex flex-col gap-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          <Ticket className="w-5 h-5 text-blue-500" /> قائمة التذاكر
        </h2>
        {tickets.length === 0 && <div className="text-center text-muted-foreground">لا توجد تذاكر بعد.</div>}
        {tickets.map(ticket => (
          <div key={ticket.id} className="glass-card bg-white/40 border-0 backdrop-blur px-4 py-3 rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div className="flex-1 flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-base font-bold text-blue-700">{ticket.subject}</span>
                <span className={`text-xs font-bold rounded px-2 py-1 ${ticket.status === 'مفتوحة' ? 'bg-green-100 text-green-800' : ticket.status === 'قيد المعالجة' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-200 text-gray-700'}`}>{ticket.status}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="w-4 h-4 text-blue-400" />
                <select value={ticket.agent} onChange={e => handleChangeAgent(ticket.id, e.target.value)} className="glass-card bg-white/50 border-0 px-2 py-1 rounded text-xs">
                  {agents.map(a => <option key={a}>{a}</option>)}
                </select>
                <span className="ml-2">عضو الدعم</span>
                <span className="ml-2">|</span>
                <select value={ticket.status} onChange={e => handleChangeStatus(ticket.id, e.target.value)} className="glass-card bg-white/50 border-0 px-2 py-1 rounded text-xs">
                  {statuses.map(s => <option key={s}>{s}</option>)}
                </select>
                <span>الحالة</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">ملاحظات داخلية:</span>
                {editId === ticket.id ? (
                  <input
                    className="glass-card px-2 py-1 rounded border-0 bg-white/60 text-xs"
                    value={editNotes}
                    onChange={e => setEditNotes(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleSaveNotes(ticket.id); }}
                    autoFocus
                  />
                ) : (
                  <span className="text-xs text-foreground">{ticket.notes}</span>
                )}
                {editId === ticket.id ? (
                  <>
                    <button className="glass-card bg-green-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleSaveNotes(ticket.id)}><Save className="w-4 h-4" /> حفظ</button>
                    <button className="glass-card bg-red-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => { setEditId(null); setEditNotes(""); }}><XCircle className="w-4 h-4" /> إلغاء</button>
                  </>
                ) : (
                  <button className="glass-card bg-yellow-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleEditNotes(ticket.id, ticket.notes)}><Edit className="w-4 h-4" /> تعديل</button>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2 items-end">
              <button className="glass-card bg-red-100/40 border-0 px-2 py-1 rounded text-xs" onClick={() => handleDelete(ticket.id)}><Trash2 className="w-4 h-4" /> حذف</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 