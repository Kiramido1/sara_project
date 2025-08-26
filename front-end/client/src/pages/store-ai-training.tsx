import { useState } from "react";
import { Sparkles, ThumbsUp, ThumbsDown, MessageCircle, User, Bot, CheckCircle } from "lucide-react";

const replies = [
  { id: 1, text: "نعم المنتج متوفر حالياً!" },
  { id: 2, text: "يمكنك إرجاع المنتج خلال 14 يوم من الاستلام." },
  { id: 3, text: "الشحن مجاني للطلبات فوق 200 ريال." },
];
const conversations = [
  { id: 1, summary: "عميل: متى يصل الطلب؟ | رد: خلال 3 أيام عمل" },
  { id: 2, summary: "عميل: أريد إرجاع المنتج | رد: يمكنك ذلك خلال 14 يوم" },
];
const behaviors = [
  { id: 1, desc: "عميل يكرر السؤال أكثر من مرة في نفس المحادثة" },
  { id: 2, desc: "عميل يستخدم لهجة عامية" },
];

export default function StoreAITraining() {
  const [ratings, setRatings] = useState<{[id:number]: 'good'|'bad'|undefined}>({});
  const [trainedConvs, setTrainedConvs] = useState<number[]>([]);
  const [trainedBehaviors, setTrainedBehaviors] = useState<number[]>([]);

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-yellow-400" /> التعليم المستمر للذكاء الاصطناعي
        </h1>
        <p className="text-muted-foreground mb-2">
          قيّم الردود ودرب الذكاء الاصطناعي على المحادثات وسلوك العملاء لبناء نموذج مخصص لمتجرك.<br/>
          <span className="text-xs text-blue-500">(كل شيء هنا وهمي للباك اند فقط، عند الربط سيتم تفعيله فعلياً)</span>
        </p>
      </div>
      {/* تقييم الردود */}
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><Bot className="w-5 h-5 text-purple-500" /> تقييم الردود</h2>
        <div className="flex flex-col gap-3">
          {replies.map(r => (
            <div key={r.id} className="glass-card bg-white/40 border-0 backdrop-blur px-4 py-3 rounded-xl flex items-center gap-3">
              <span className="text-base text-foreground flex-1">{r.text}</span>
              <button className={`glass-card px-2 py-1 rounded bg-green-100/40 border-0 flex items-center gap-1 ${ratings[r.id]==='good' ? 'ring-2 ring-green-400' : ''}`} onClick={() => setRatings({...ratings, [r.id]: 'good'})}><ThumbsUp className="w-4 h-4 text-green-600" /> جيد</button>
              <button className={`glass-card px-2 py-1 rounded bg-red-100/40 border-0 flex items-center gap-1 ${ratings[r.id]==='bad' ? 'ring-2 ring-red-400' : ''}`} onClick={() => setRatings({...ratings, [r.id]: 'bad'})}><ThumbsDown className="w-4 h-4 text-red-600" /> غير جيد</button>
            </div>
          ))}
        </div>
      </div>
      {/* تدريب على المحادثات */}
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><MessageCircle className="w-5 h-5 text-blue-500" /> تدريب على المحادثات</h2>
        <div className="flex flex-col gap-3">
          {conversations.map(c => (
            <div key={c.id} className="glass-card bg-white/40 border-0 backdrop-blur px-4 py-3 rounded-xl flex items-center gap-3">
              <span className="text-base text-foreground flex-1">{c.summary}</span>
              <button className={`glass-card px-3 py-1 rounded bg-blue-100/40 border-0 flex items-center gap-1 ${trainedConvs.includes(c.id) ? 'ring-2 ring-blue-400' : ''}`} onClick={() => setTrainedConvs(tc => tc.includes(c.id) ? tc : [...tc, c.id])}><CheckCircle className="w-4 h-4 text-blue-600" /> تدريب</button>
            </div>
          ))}
        </div>
      </div>
      {/* تدريب على سلوك العميل */}
      <div className="glass-card bg-white/30 border-0 backdrop-blur rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><User className="w-5 h-5 text-green-500" /> تدريب على سلوك العميل</h2>
        <div className="flex flex-col gap-3">
          {behaviors.map(b => (
            <div key={b.id} className="glass-card bg-white/40 border-0 backdrop-blur px-4 py-3 rounded-xl flex items-center gap-3">
              <span className="text-base text-foreground flex-1">{b.desc}</span>
              <button className={`glass-card px-3 py-1 rounded bg-green-100/40 border-0 flex items-center gap-1 ${trainedBehaviors.includes(b.id) ? 'ring-2 ring-green-400' : ''}`} onClick={() => setTrainedBehaviors(tb => tb.includes(b.id) ? tb : [...tb, b.id])}><CheckCircle className="w-4 h-4 text-green-600" /> تدريب</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 