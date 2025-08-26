import { useState } from "react";
import { Bot, User, Sparkles, Smile, Shield, Zap, MessageCircle } from "lucide-react";

const demoReplies = [
  { role: "user", text: "هل المنتج متوفر؟" },
  { role: "ai", text: "نعم المنتج متوفر حالياً! هل ترغب في طلبه؟ 😊" },
  { role: "user", text: "ما هي سياسة الإرجاع؟" },
  { role: "ai", text: "يمكنك إرجاع المنتج خلال 14 يوم من الاستلام. لأي استفسار إضافي أنا هنا!" },
  { role: "user", text: "هل يوجد شحن مجاني؟" },
  { role: "ai", text: "نعم، الشحن مجاني للطلبات فوق 200 ريال 🚚" },
  { role: "user", text: "هل يوجد خصومات؟" },
  { role: "ai", text: "نعم، لدينا خصومات موسمية حالياً!" },
  { role: "user", text: "أريد متابعة حالة طلبي" },
  { role: "ai", text: "يرجى تزويدي برقم الطلب وسأساعدك فوراً." },
];

const tones = [
  { key: "friendly", label: "ودود", icon: <Smile className="w-4 h-4" /> },
  { key: "formal", label: "رسمي", icon: <Shield className="w-4 h-4" /> },
  { key: "sarcastic", label: "ساخر", icon: <Zap className="w-4 h-4" /> },
  { key: "excited", label: "متحمس", icon: <Sparkles className="w-4 h-4" /> },
];

export default function AIChatAgent() {
  const [messages, setMessages] = useState(demoReplies);
  const [input, setInput] = useState("");
  const [tone, setTone] = useState("friendly");
  const [mode, setMode] = useState<"ai" | "human">("ai");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", text: input }]);
    // رد تجريبي فقط
    setTimeout(() => {
      setMessages(msgs => [...msgs, { role: "ai", text: `رد (${tones.find(t => t.key === tone)?.label}): ${input} (تجريبي)` }]);
    }, 700);
    setInput("");
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Bot className="w-6 h-6 text-blue-500" /> نظام الردود الذكي (AI Chat Agent)
        </h1>
        <p className="text-muted-foreground mb-2">
          ردود آلية مدعومة بالذكاء الاصطناعي على حالة الطلب، سياسة الإرجاع، توفّر المنتج، الشحن، الخصومات، الشحن المجاني...<br/>
          يدعم العربية واللهجات، ويمكن التحوّل من "آلي" إلى "بشري" عند الحاجة.
        </p>
        <div className="flex flex-wrap gap-2 mb-2">
          <span className="text-sm text-muted-foreground">نبرة الرد:</span>
          {tones.map(t => (
            <button
              key={t.key}
              className={`glass-card px-3 py-1 rounded-xl flex items-center gap-1 text-sm font-medium border-0 ${tone === t.key ? 'bg-blue-200/60 text-blue-900' : ''}`}
              onClick={() => setTone(t.key)}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 mb-2">
          <span className="text-sm text-muted-foreground">الوضع:</span>
          <button
            className={`glass-card px-3 py-1 rounded-xl border-0 ${mode === 'ai' ? 'bg-green-200/60 text-green-900' : ''}`}
            onClick={() => setMode('ai')}
          >آلي</button>
          <button
            className={`glass-card px-3 py-1 rounded-xl border-0 ${mode === 'human' ? 'bg-yellow-200/60 text-yellow-900' : ''}`}
            onClick={() => setMode('human')}
          >بشري</button>
        </div>
        <div className="text-xs text-muted-foreground mb-2">جميع الردود تدعم العربية واللهجات المحلية تلقائياً.</div>
      </div>
      {/* واجهة المحادثة */}
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 flex flex-col gap-4" style={{ minHeight: 400 }}>
        <div className="flex-1 space-y-3 overflow-y-auto max-h-72">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}> 
              <div className={`glass-card px-4 py-2 rounded-2xl max-w-xs ${msg.role === 'user' ? 'bg-blue-100/60 text-right ml-2' : 'bg-white/60 text-left mr-2'}`}>
                {msg.role === 'user' ? <User className="inline w-4 h-4 mr-1 text-blue-500" /> : <Bot className="inline w-4 h-4 mr-1 text-purple-500" />} {msg.text}
              </div>
            </div>
          ))}
        </div>
        {mode === 'ai' ? (
          <div className="flex gap-2 mt-2">
            <input
              className="glass-card flex-1 px-4 py-2 rounded-2xl border-0 bg-white/50 focus:outline-none"
              placeholder="اكتب سؤالك..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
            />
            <button className="glass-card px-4 py-2 rounded-2xl bg-blue-500 text-white font-bold border-0" onClick={handleSend}>
              <MessageCircle className="inline w-4 h-4 mr-1" /> إرسال
            </button>
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-4">تم التحويل إلى موظف بشري. سيتم الرد عليك قريباً.</div>
        )}
      </div>
    </div>
  );
} 