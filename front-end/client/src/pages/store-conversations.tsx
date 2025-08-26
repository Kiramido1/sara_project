import { useState } from "react";
import { MessageCircle, User, Store, CheckCircle, Truck, Percent, Send, Receipt } from "lucide-react";

const initialMessages = [
  { from: "user", text: "مرحباً، أريد شراء سماعة بلوتوث." },
  { from: "store", text: "مرحباً بك! سعر السماعة 150 ريال ويوجد خصم 10%." },
  { from: "user", text: "هل يوجد شحن مجاني؟" },
  { from: "store", text: "نعم، الشحن مجاني للطلبات فوق 200 ريال." },
];

export default function StoreConversations() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState({ name: "", address: "", phone: "" });
  const [formDone, setFormDone] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [negotiation, setNegotiation] = useState<{active: boolean, step: number, basePrice: number, offerPrice: number} | null>(null);

  // منطق التفاوض والسعر
  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);
    // تفاوض السعر
    if (input.match(/خصم خاص|سعر أقل|أقل سعر|تفاوض|كم آخر سعر/)) {
      setNegotiation({ active: true, step: 1, basePrice: 150, offerPrice: 140 });
      setTimeout(() => {
        setMessages(msgs => [...msgs, { from: "store", text: "يمكننا منحك خصم خاص: السعر الجديد 140 ريال. هل يناسبك؟" }]);
      }, 700);
      setInput("");
      return;
    }
    if (negotiation?.active && negotiation.step === 1 && input.match(/ممكن أقل|لا زال غالي|خصم أكثر/)) {
      setNegotiation({ ...negotiation, step: 2, offerPrice: 135 });
      setTimeout(() => {
        setMessages(msgs => [...msgs, { from: "store", text: "حسناً، السعر النهائي لك 135 ريال مع شحن مجاني!" }]);
      }, 700);
      setInput("");
      return;
    }
    // رد تلقائي واقعي
    setTimeout(() => {
      let reply = "";
      if (input.includes("خصم")) reply = "نعم، يوجد خصم 10% على بعض المنتجات. إذا الكمية كبيرة يمكننا منحك خصم خاص.";
      else if (input.includes("شحن مجاني")) reply = "نعم، الشحن مجاني للطلبات فوق 200 ريال أو عند شراء أكثر من منتجين.";
      else if (input.includes("شراء") || input.includes("أريد")) reply = "يرجى تأكيد الشراء وسنطلب بياناتك لإتمام الطلب.";
      else if (input.match(/موافق|أرغب بالشراء|تم الموافقة/)) { setShowForm(true); reply = "يرجى إدخال بياناتك لإتمام الطلب."; }
      else reply = "تم استلام رسالتك وسنرد عليك قريباً.";
      setMessages(msgs => [...msgs, { from: "store", text: reply }]);
      if (reply.includes("إدخال بياناتك")) setShowForm(true);
    }, 700);
    setInput("");
  };

  const handleFormSubmit = (e: any) => {
    e.preventDefault();
    setFormDone(true);
    setShowForm(false);
    const fakeOrderId = Math.floor(Math.random() * 90000 + 10000).toString();
    setOrderId(fakeOrderId);
    setMessages(msgs => [
      ...msgs,
      { from: "store", text: `تم استلام بياناتك (${customer.name} - ${customer.phone}) وسيتم التواصل معك لإتمام الطلب.` },
      { from: "store", text: `تم تأكيد طلبك بنجاح! رقم الطلب: #${fakeOrderId}` },
      { from: "store", text: `سيتم شحن المنتج إلى (${customer.address}) خلال 2-5 أيام عمل. شكراً لثقتك بنا!` },
    ]);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <MessageCircle className="w-6 h-6 text-blue-500" /> إدارة المحادثات قبل وبعد البيع
        </h1>
        <p className="text-muted-foreground mb-2">جمع بيانات العميل عند تأكيد الشراء ودعم تفاوض السعر تلقائيًا حسب سياسات المتجر.</p>
      </div>
      {/* واجهة المحادثة */}
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 flex flex-col gap-4 mb-8" style={{ minHeight: 350 }}>
        <div className="flex-1 space-y-3 overflow-y-auto max-h-72">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}> 
              <div className={`glass-card px-4 py-2 rounded-2xl max-w-xs ${msg.from === 'user' ? 'bg-blue-100/60 text-right ml-2' : 'bg-white/60 text-left mr-2'}`}>
                {msg.from === 'user' ? <User className="inline w-4 h-4 mr-1 text-blue-500" /> : <Store className="inline w-4 h-4 mr-1 text-purple-500" />} {msg.text}
              </div>
            </div>
          ))}
          {formDone && customer.name && (
            <div className="flex justify-start">
              <div className="glass-card bg-green-100/40 px-4 py-2 rounded-2xl max-w-xs text-left mr-2 flex flex-col gap-1">
                <div className="font-bold text-green-700 flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500" /> بيانات العميل</div>
                <div className="text-xs text-foreground">الاسم: {customer.name}</div>
                <div className="text-xs text-foreground">العنوان: {customer.address}</div>
                <div className="text-xs text-foreground">رقم التواصل: {customer.phone}</div>
                {orderId && <div className="text-xs text-blue-700 flex items-center gap-1"><Receipt className="w-4 h-4" /> رقم الطلب: #{orderId}</div>}
              </div>
            </div>
          )}
        </div>
        {!showForm && !formDone && (
          <div className="flex gap-2 mt-2">
            <input
              className="glass-card flex-1 px-4 py-2 rounded-2xl border-0 bg-white/50 focus:outline-none"
              placeholder="اكتب رسالتك..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
            />
            <button className="glass-card px-4 py-2 rounded-2xl bg-blue-500 text-white font-bold border-0" onClick={handleSend}>
              <Send className="inline w-4 h-4 mr-1" /> إرسال
            </button>
          </div>
        )}
        {showForm && !formDone && (
          <form onSubmit={handleFormSubmit} className="glass-card bg-white/40 border-0 backdrop-blur p-4 rounded-2xl flex flex-col gap-3 mt-4">
            <div className="font-bold text-blue-700 flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-500" /> يرجى إدخال بياناتك لإتمام الطلب:</div>
            <input className="glass-card px-3 py-2 rounded-xl border-0 bg-white/50" placeholder="الاسم الكامل" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} required />
            <input className="glass-card px-3 py-2 rounded-xl border-0 bg-white/50" placeholder="العنوان" value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} required />
            <input className="glass-card px-3 py-2 rounded-xl border-0 bg-white/50" placeholder="رقم التواصل" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} required />
            <button className="glass-card px-4 py-2 rounded-xl bg-green-500 text-white font-bold border-0 mt-2" type="submit">تأكيد البيانات</button>
          </form>
        )}
        {formDone && (
          <div className="text-center text-green-700 font-bold flex items-center gap-2 justify-center mt-4"><CheckCircle className="w-5 h-5 text-green-500" /> تم استلام بياناتك بنجاح!</div>
        )}
      </div>
      {/* توضيح التفاوض */}
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 flex flex-col gap-2">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2"><Percent className="w-5 h-5 text-purple-500" /> دعم تفاوض السعر تلقائيًا</h2>
        <p className="text-muted-foreground">عند سؤال العميل عن الخصومات أو الشحن المجاني أو التفاوض على السعر، يتم الرد تلقائيًا حسب سياسات المتجر (وهمي).</p>
      </div>
    </div>
  );
} 