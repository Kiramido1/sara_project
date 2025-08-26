import React, { useRef, useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { FloatingShapes } from "@/components/background/floating-shapes";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { useTheme } from "@/hooks/use-theme";
import { Moon, Sun } from "lucide-react";
import { motion } from 'framer-motion';

const features = [
  {
    icon: "📱",
    title: {
      ar: "تطبيق أصحاب المتاجر على Facebook & Instagram",
      en: "Store Owners App for Facebook & Instagram"
    },
    desc: {
      ar: "واجهة مخصّصة لكل متجر لإدارة العملاء والتفاعل مع الرسائل والتعليقات عبر المنصات الاجتماعية.",
      en: "A dedicated dashboard for each store to manage customers and interact with messages and comments across social platforms."
    },
    details: [
      {
        icon: "🤖",
        ar: "رد آلي فوري وطبيعي على رسائل وتعليقات العملاء في فيسبوك وإنستغرام.",
        en: "Instant, human-like auto-replies to messages and comments on Facebook & Instagram."
      },
      {
        icon: "🎨",
        ar: "تخصيص الواجهة والأداء بما يناسب هوية المتجر.",
        en: "Customize dashboard and performance to match your store's identity."
      },
      {
        icon: "🔗",
        ar: "تكامل وسحب الرسائل والتعليقات تلقائيًا إلى واجهة موحدة.",
        en: "Integrate and pull messages/comments automatically into a unified interface."
      }
    ]
  },
  {
    icon: "💬",
    title: {
      ar: "نظام الردود الذكي (AI Chat Agent)",
      en: "Smart Replies System (AI Chat Agent)"
    },
    desc: {
      ar: "روبوت دردشة مدرّب على سياسات المتجر، يدعم العربية واللهجات، مع إمكانية التحول لبشري عند الحاجة.",
      en: "AI chatbot trained on store policies, supports Arabic dialects, and can escalate to human support."
    },
    details: [
      {
        icon: "🗣️",
        ar: "تخصيص نبرة الرد (ودود، رسمي، ساخر...)",
        en: "Customize reply tone (friendly, formal, witty, etc.)"
      },
      {
        icon: "📦",
        ar: "ردود تلقائية حول حالة الطلب، الشحن، الخصومات، سياسة الإرجاع.",
        en: "Auto-replies about order status, shipping, discounts, return policy."
      },
      {
        icon: "🔄",
        ar: "تحويل الرد من آلي إلى بشري عند الحاجة.",
        en: "Escalate from AI to human when needed."
      }
    ]
  },
  {
    icon: "📊",
    title: {
      ar: "لوحة تحكم المتجر (Store Dashboard)",
      en: "Store Dashboard"
    },
    desc: {
      ar: "إحصائيات وتحليلات متقدمة لأداء المتجر والدعم.",
      en: "Advanced analytics and statistics for store and support performance."
    },
    details: [
      {
        icon: "⏱️",
        ar: "متوسط وقت الاستجابة، نسبة الرد الآلي، تقييم رضا العملاء.",
        en: "Avg. response time, auto-reply ratio, customer satisfaction."
      },
      {
        icon: "📈",
        ar: "تقارير ورسوم بيانية يومية/أسبوعية/شهرية.",
        en: "Daily/weekly/monthly reports and charts."
      },
      {
        icon: "🕒",
        ar: "تحليل أوقات الذروة وتصنيف الرسائل.",
        en: "Peak time analysis and message classification."
      }
    ]
  },
  {
    icon: "📚",
    title: {
      ar: "قاعدة المعرفة والردود الجاهزة",
      en: "Knowledge Base & Canned Responses"
    },
    desc: {
      ar: "إضافة سياسات وشروط التوصيل والإرجاع، يتعلم منها الذكاء الاصطناعي.",
      en: "Add policies, delivery/return terms, and let AI learn from them."
    },
    details: [
      {
        icon: "📝",
        ar: "إضافة وتخصيص الردود الشائعة والسياسات.",
        en: "Add and customize common replies and policies."
      },
      {
        icon: "🤓",
        ar: "تحسين دقة الذكاء الاصطناعي باستمرار.",
        en: "Continuously improve AI accuracy."
      }
    ]
  },
  {
    icon: "🎫",
    title: {
      ar: "نظام التذاكر (Ticketing)",
      en: "Ticketing System"
    },
    desc: {
      ar: "تحويل المحادثات إلى تذاكر وتعيينها لأعضاء الفريق مع ملاحظات داخلية.",
      en: "Convert chats to tickets, assign to team members with internal notes."
    },
    details: [
      {
        icon: "👥",
        ar: "توزيع التذاكر على فريق الدعم وتغيير الحالة.",
        en: "Assign tickets to support team and change status."
      }
    ]
  },
  {
    icon: "🔔",
    title: {
      ar: "الإشعارات والتنبيهات",
      en: "Notifications & Alerts"
    },
    desc: {
      ar: "تنبيه للرسائل غير المردّ عليها أو التي تحتاج تدخل بشري.",
      en: "Alerts for unanswered or human-needed messages."
    },
    details: [
      {
        icon: "⏰",
        ar: "تنبيه للرسائل المتأخرة أو الغريبة.",
        en: "Alert for late or unusual messages."
      }
    ]
  },
  {
    icon: "🧠",
    title: {
      ar: "التعليم المستمر للذكاء الاصطناعي",
      en: "Continuous AI Training"
    },
    desc: {
      ar: "تقييم الردود وتدريب الذكاء الاصطناعي على محادثات وسلوك العملاء.",
      en: "Rate replies and train AI on conversations and customer behavior."
    },
    details: [
      {
        icon: "👍👎",
        ar: "تقييم الردود لبناء نموذج مخصص للمتجر.",
        en: "Rate replies to build a custom model for your store."
      }
    ]
  },
  {
    icon: "🛒",
    title: {
      ar: "إدارة المنتجات",
      en: "Product Management"
    },
    desc: {
      ar: "جدول المنتجات، تنبيهات المخزون، إعداد سياسات الضمان والتوصيل.",
      en: "Product table, stock alerts, set warranty and delivery policies."
    },
    details: [
      {
        icon: "📦",
        ar: "تنبيه عند الحد الأدنى للمخزون وحالة التوفر.",
        en: "Alert for low stock and availability."
      },
      {
        icon: "🚚",
        ar: "إعداد سياسات التوصيل المجاني أو المدفوع.",
        en: "Set free or paid delivery policies."
      }
    ]
  },
  {
    icon: "💬",
    title: {
      ar: "إدارة المحادثات قبل وبعد البيع",
      en: "Pre & Post-Sale Conversation Management"
    },
    desc: {
      ar: "جمع بيانات العميل ودعم التفاوض التلقائي على السعر والتوصيل.",
      en: "Collect customer data and support auto-negotiation for price and delivery."
    },
    details: [
      {
        icon: "📝",
        ar: "جمع بيانات العميل عند تأكيد الشراء.",
        en: "Collect customer data on purchase confirmation."
      },
      {
        icon: "🤝",
        ar: "تفاوض تلقائي حول الخصومات والتوصيل.",
        en: "Auto-negotiate discounts and delivery."
      }
    ]
  },
  {
    icon: "🏷️",
    title: {
      ar: "تصنيف العملاء",
      en: "Customer Segmentation"
    },
    desc: {
      ar: "تصنيف العملاء حسب درجة الاهتمام والمتابعة حتى إتمام البيع.",
      en: "Segment customers by interest and follow-up until sale is closed."
    },
    details: [
      {
        icon: "🔥",
        ar: "مهتم، ساخن، جاري الإقناع، تم البيع.",
        en: "Interested, Hot, In Progress, Closed Sale."
      }
    ]
  }
];

// Group features into sections
const featureSections = [
  {
    section: {
      ar: "إدارة العملاء والتواصل",
      en: "Customer Management & Communication"
    },
    features: [features[0], features[8], features[9], features[10]]
  },
  {
    section: {
      ar: "الذكاء الاصطناعي والدعم الذكي",
      en: "AI & Smart Support"
    },
    features: [features[1], features[3], features[6]]
  },
  {
    section: {
      ar: "التحليلات والإدارة",
      en: "Analytics & Management"
    },
    features: [features[2], features[4], features[5], features[7]]
  }
];

// Helper: split array into chunks
function chunkArray<T>(arr: T[], size: number): T[][] {
  const res: T[][] = [];
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
  return res;
}

export default function Landing() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  // عدل toggleTheme ليجعل 'modern' هو الأخير في الترتيب
  const toggleTheme = () => {
    if (theme === "dark") setTheme("white");
    else if (theme === "white") setTheme("purewhite");
    else if (theme === "purewhite") setTheme("modern");
    else setTheme("dark");
  };

  const headerRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const plansRef = useRef<HTMLDivElement>(null);
  const sectionRefs: React.RefObject<HTMLDivElement>[] = [headerRef, whyRef, featuresRef, plansRef];
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlansSectionActive, setIsPlansSectionActive] = useState(false);

  // --- New: refs for all feature rows (not cards) ---
  const featureRows = featureSections.flatMap(section => chunkArray(section.features, 3));
  const featureRowRefs = featureRows.map(() => useRef<HTMLDivElement>(null));
  const [activeFeatureRowIdx, setActiveFeatureRowIdx] = useState(-1);
  const [activePlanIdx, setActivePlanIdx] = useState(-1);

  // --- Plan card refs (for carousel spotlight) ---
  const planCardRefs = Array.from({ length: 5 }, () => useRef<HTMLDivElement>(null));
  // --- Hover state for plans ---
  const [hoveredPlanIdx, setHoveredPlanIdx] = useState<number | null>(null);

  // --- Carousel logic for plans ---
  const plansCarouselRef = useRef<HTMLDivElement>(null);
  const [carouselScroll, setCarouselScroll] = useState(0);
  // Helper: scroll to card
  const scrollToPlan = useCallback((idx: number) => {
    const ref = planCardRefs[idx];
    if (ref.current && plansCarouselRef.current) {
      const parent = plansCarouselRef.current;
      const rect = ref.current.getBoundingClientRect();
      const parentRect = parent.getBoundingClientRect();
      const scrollLeft = parent.scrollLeft + (rect.left - parentRect.left) - parentRect.width / 2 + rect.width / 2;
      parent.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  }, [planCardRefs]);

  useEffect(() => {
    const onScroll = () => {
      // --- Feature rows spotlight ---
      const mid = window.innerHeight / 2;
      const rowDistances = featureRowRefs.map(ref => {
        if (!ref.current) return Infinity;
        const rect = ref.current.getBoundingClientRect();
        return Math.abs((rect.top + rect.bottom) / 2 - mid);
      });
      const minRowIdx = rowDistances.indexOf(Math.min(...rowDistances));
      setActiveFeatureRowIdx(minRowIdx);
      // --- Plan cards spotlight ---
      const planDistances = planCardRefs.map(ref => {
        if (!ref.current) return Infinity;
        const rect = ref.current.getBoundingClientRect();
        return Math.abs((rect.top + rect.bottom) / 2 - mid);
      });
      const minPlanIdx = planDistances.indexOf(Math.min(...planDistances));
      setActivePlanIdx(minPlanIdx);
      // --- Section spotlight (keep old logic for main sections) ---
      const sectionDistances = sectionRefs.map(ref => {
        if (!ref.current) return Infinity;
        const rect = ref.current.getBoundingClientRect();
        return Math.abs((rect.top + rect.bottom) / 2 - mid);
      });
      const minIdx = sectionDistances.indexOf(Math.min(...sectionDistances));
      setActiveIdx(minIdx);
      // --- Plans section active ---
      if (plansRef.current) {
        const rect = plansRef.current.getBoundingClientRect();
        const mid = window.innerHeight / 2;
        const isActive = rect.top < mid && rect.bottom > mid;
        setIsPlansSectionActive(isActive);
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll(); // initial
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Variants for staggered children
  const staggerContainer = {
    visible: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
    hidden: {}
  };
  const fadeZoomBlur = {
    hidden: { opacity: 0, scale: 0.92, y: 30, filter: 'blur(16px)' },
    visible: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: 'easeOut' } }
  };

  // --- Helper for row spotlight style ---
  function getRowSpotlightProps(idx: number, active: number) {
    return {
      animate: {
        scale: idx === active ? 1 : 0.92,
        filter: idx === active ? 'blur(0px)' : 'blur(10px)',
        opacity: idx === active ? 1 : 0.5,
        zIndex: idx === active ? 2 : 1,
      },
      transition: { type: 'spring', stiffness: 120, damping: 20 },
    };
  }

  // --- Helper for card spotlight style (for plans carousel, now hover-based) ---
  function getCardSpotlightProps(idx: number, active: number, isPlansSectionActive: boolean) {
    return {
      animate: isPlansSectionActive
        ? {
            scale: 1,
            filter: 'blur(0px)',
            opacity: 1,
            zIndex: 1,
          }
        : {
            scale: idx === active ? 1 : 0.92,
            filter: idx === active ? 'blur(0px)' : 'blur(10px)',
            opacity: idx === active ? 1 : 0.5,
            zIndex: idx === active ? 2 : 1,
          },
      transition: { type: 'spring', stiffness: 120, damping: 20 },
    };
  }

  return (
    <div className={`min-h-screen w-full relative overflow-x-hidden ${theme === "purewhite" ? "bg-white text-gray-900" : theme === "modern" ? "bg-gradient-to-br from-[#f8f6ff] to-[#e0e7ff] text-gray-900" : "bg-background text-foreground"}`}>
      {/* Parallax Background Layer with Zoom-in */}
      {theme !== "purewhite" && (
        <motion.div
          initial={{ scale: 1 }}
          whileInView={{ scale: 1.15 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none"
          style={{ background: theme === "modern" ? 'linear-gradient(135deg, #e0aaff 0%, #a21caf 100%)' : 'linear-gradient(135deg, #1e1b4b 0%, #7c3aed 100%)', filter: 'blur(2px)' }}
        />
      )}
      <FloatingShapes />
      <div className="flex flex-col items-center justify-center min-h-[220vh] w-full relative z-10">
        <div className="absolute top-6 right-6 z-20 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl transition-all duration-300 border border-white/20 dark:bg-gray-800/20 dark:border-gray-700/20 hover:bg-white/60 hover:backdrop-blur-lg hover:shadow-[0_0_16px_4px_rgba(255,255,255,0.18)] dark:hover:bg-blue-400/20 dark:hover:shadow-[0_0_18px_6px_rgba(96,165,250,0.18)] dark:hover:border-blue-400/30"
          >
            {/* Modern: Gradient Star (not sun/moon) */}
            {theme === "modern" && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <defs>
                  <radialGradient id="starGradient" cx="50%" cy="50%" r="70%">
                    <stop offset="0%" stopColor="#e0aaff" />
                    <stop offset="100%" stopColor="#a21caf" />
                  </radialGradient>
                </defs>
                <polygon points="12,3 14.8,9.2 21.5,9.7 16,14.1 17.7,20.7 12,17.2 6.3,20.7 8,14.1 2.5,9.7 9.2,9.2" fill="url(#starGradient)" />
              </svg>
            )}
            {/* Dark: White Sun */}
            {theme === "dark" && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="6" fill="#fff" />
                <g stroke="#fff" strokeWidth="2" strokeLinecap="round">
                  <line x1="12" y1="2" x2="12" y2="5" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="5" y2="12" />
                  <line x1="19" y1="12" x2="22" y2="12" />
                  <line x1="5.6" y1="5.6" x2="7.8" y2="7.8" />
                  <line x1="16.2" y1="16.2" x2="18.4" y2="18.4" />
                  <line x1="5.6" y1="18.4" x2="7.8" y2="16.2" />
                  <line x1="16.2" y1="7.8" x2="18.4" y2="5.6" />
                </g>
              </svg>
            )}
            {/* White: Ivory/Gold Sun */}
            {theme === "white" && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="6" fill="#ffe066" />
                <g stroke="#ffe066" strokeWidth="2" strokeLinecap="round">
                  <line x1="12" y1="2" x2="12" y2="5" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="5" y2="12" />
                  <line x1="19" y1="12" x2="22" y2="12" />
                  <line x1="5.6" y1="5.6" x2="7.8" y2="7.8" />
                  <line x1="16.2" y1="16.2" x2="18.4" y2="18.4" />
                  <line x1="5.6" y1="18.4" x2="7.8" y2="16.2" />
                  <line x1="16.2" y1="7.8" x2="18.4" y2="5.6" />
                </g>
              </svg>
            )}
            {/* Purewhite: Gray/Black Sun */}
            {theme === "purewhite" && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="6" fill="#bbb" />
                <g stroke="#222" strokeWidth="2" strokeLinecap="round">
                  <line x1="12" y1="2" x2="12" y2="5" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="5" y2="12" />
                  <line x1="19" y1="12" x2="22" y2="12" />
                  <line x1="5.6" y1="5.6" x2="7.8" y2="7.8" />
                  <line x1="16.2" y1="16.2" x2="18.4" y2="18.4" />
                  <line x1="5.6" y1="18.4" x2="7.8" y2="16.2" />
                  <line x1="16.2" y1="7.8" x2="18.4" y2="5.6" />
                </g>
              </svg>
            )}
          </Button>
          <LanguageToggle />
        </div>
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-12 relative z-10">
          {/* Header Section (Always visible, min-h for scroll) */}
          <motion.div
            ref={headerRef}
            initial="visible"
            animate="visible"
            variants={fadeZoomBlur}
            className="text-center mb-10 min-h-[80vh] flex flex-col justify-center"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-black dark:text-white">
              {language === "ar" ? "منصة سارة لأصحاب المتاجر" : "Sara Platform for Store Owners"}
            </h1>
            <p className={`text-lg md:text-xl mb-4 ${theme === "purewhite" ? "text-gray-700" : "text-muted-foreground"}`}>
              {language === "ar"
                ? "انضم الآن وحقق نموًا لمتجرك مع حلول الذكاء الاصطناعي المتقدمة!"
                : "Join now and grow your store with advanced AI solutions!"}
            </p>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col md:flex-row gap-4 justify-center mt-6"
            >
              <motion.div variants={fadeZoomBlur}>
                <Button
                  size="lg"
                  className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg"
                  onClick={() => navigate("/auth")}
                >
                  {language === "ar" ? "تسجيل الدخول" : "Login"}
                </Button>
              </motion.div>
              <motion.div variants={fadeZoomBlur}>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full md:w-auto border-blue-600 text-blue-700 dark:text-blue-300 font-bold hover:bg-blue-50 dark:hover:bg-blue-900/20"
                  onClick={() => navigate("/auth", { state: { tab: "register" } })}
                >
                  {language === "ar" ? "إنشاء حساب جديد" : "Create New Account"}
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
          {/* Why Section (shows after scrollY > 100) */}
          <motion.div
            ref={whyRef}
            initial="hidden"
            animate={whyRef.current ? "visible" : "hidden"}
            exit="hidden"
            variants={fadeZoomBlur}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          >
            <h2 className={`text-2xl md:text-3xl font-extrabold text-center mb-2 mt-8 ${theme === "purewhite" ? "text-purple-900" : "text-purple-900 dark:text-purple-200"}`}>
              {language === "ar"
                ? "لماذا منصة سارة هي الخيار الأمثل لأصحاب المتاجر؟"
                : "Why Sara Platform is the Best Choice for Store Owners?"}
            </h2>
            <p className={`text-center mb-10 max-w-2xl mx-auto ${theme === "purewhite" ? "text-gray-700" : "text-muted-foreground"}`}>
              {language === "ar"
                ? "كل ما يحتاجه متجرك لإدارة العملاء، الرد الذكي، التحليلات، المنتجات والمزيد في مكان واحد!"
                : "Everything your store needs: customer management, smart replies, analytics, products, and more—all in one place!"}
            </p>
          </motion.div>
          {/* Features Sections (shows after scrollY > 400) */}
          <motion.div
            ref={featuresRef}
            variants={staggerContainer}
            initial="hidden"
            animate={featuresRef.current ? "visible" : "hidden"}
            exit="hidden"
            className="flex flex-col gap-12 mb-10"
          >
            {/* Render all feature rows (3 cards per row) */}
            {featureRows.map((row, rowIdx) => (
              <motion.div
                key={rowIdx}
                ref={featureRowRefs[rowIdx]}
                {...getRowSpotlightProps(rowIdx, activeFeatureRowIdx)}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                variants={fadeZoomBlur}
              >
                {row.filter(Boolean).map((f, i) => (
                  <motion.div key={i} variants={fadeZoomBlur}>
                    <Card className="glass-card flex flex-col items-center text-center p-6 rounded-3xl border-0 shadow-md h-full">
                      <CardHeader className="flex flex-col items-center justify-center space-y-2 p-0 mb-2">
                        <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 via-pink-400 to-blue-400 text-white text-3xl shadow-lg">
                          {f.icon}
                        </span>
                        <CardTitle className={`text-lg font-bold ${theme === "purewhite" ? "text-gray-900" : "text-purple-900 dark:text-purple-200"}`}>
                          {f.title[language]}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <CardDescription className={`mb-2 text-base font-medium ${theme === "purewhite" ? "text-gray-700" : "text-muted-foreground"}`}>
                          {f.desc[language]}
                        </CardDescription>
                        <ul className="list-none pl-0 space-y-1 mt-2">
                          {f.details && f.details.slice(0,1).map((d, j) => (
                            <li key={j} className={`flex items-center gap-2 text-xs justify-center ${theme === "purewhite" ? "text-gray-700" : "text-gray-700 dark:text-gray-200"}`}>
                              <span className="text-purple-500 dark:text-purple-300 text-base">{d.icon}</span>
                              <span>{d[language]}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            ))}
          </motion.div>
          {/* Subscription Plans Section (shows after scrollY > 800) */}
          <motion.div
            ref={plansRef}
            initial="hidden"
            animate={plansRef.current ? "visible" : "hidden"}
            exit="hidden"
            variants={fadeZoomBlur}
            transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
          >
            <h2 className={`text-2xl md:text-3xl font-extrabold text-center mb-2 mt-16 ${theme === "purewhite" ? "text-purple-900" : "text-purple-900 dark:text-purple-200"}`}>
              {language === "ar" ? "خطط الاشتراك" : "Subscription Plans"}
            </h2>
            <p className={`text-center mb-10 max-w-2xl mx-auto ${theme === "purewhite" ? "text-gray-700" : "text-muted-foreground"}`}>
              {language === "ar"
                ? "اختر الخطة التي تناسب حجم متجرك واحتياجاتك."
                : "Choose the plan that fits your store size and needs."}
            </p>
            <div className="relative w-full">
              {/* Carousel Arrows */}
              <button
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-900/80 rounded-full shadow p-2 border border-gray-300 dark:border-gray-700 hover:bg-white"
                onClick={() => {
                  const newIdx = Math.max(activePlanIdx - 1, 0);
                  scrollToPlan(newIdx);
                  setActivePlanIdx(newIdx);
                }}
                style={{display: activePlanIdx > 0 ? 'block' : 'none'}}
                aria-label="Previous plan"
              >
                <span style={{fontSize: 24}}>&larr;</span>
              </button>
              <button
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-900/80 rounded-full shadow p-2 border border-gray-300 dark:border-gray-700 hover:bg-white"
                onClick={() => {
                  const newIdx = Math.min(activePlanIdx + 1, 4);
                  scrollToPlan(newIdx);
                  setActivePlanIdx(newIdx);
                }}
                style={{display: activePlanIdx < 4 ? 'block' : 'none'}}
                aria-label="Next plan"
              >
                <span style={{fontSize: 24}}>&rarr;</span>
              </button>
              <motion.div
                ref={plansCarouselRef}
                className="flex flex-row gap-8 overflow-x-auto no-scrollbar py-4 px-2 scroll-smooth"
                style={{scrollSnapType: 'x mandatory'}}
                onScroll={() => setCarouselScroll(plansCarouselRef.current?.scrollLeft || 0)}
              >
                {/* Free 7-day Trial */}
                <motion.div
                  ref={planCardRefs[0]}
                  {...getCardSpotlightProps(0, activePlanIdx, isPlansSectionActive)}
                  variants={fadeZoomBlur}
                  style={{scrollSnapAlign: 'center', minWidth: 320, maxWidth: 340}}
                  onMouseEnter={() => setHoveredPlanIdx(0)}
                  onMouseLeave={() => setHoveredPlanIdx(null)}
                >
                  <Card className="glass-card flex flex-col items-center text-center p-8 rounded-3xl border-0 shadow-xl h-full min-w-[240px] max-w-[320px] mx-auto scale-100 hover:scale-105 transition-transform duration-300 bg-white/80 dark:bg-gray-900/80 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 dark:bg-gray-900/60 rounded-3xl z-0" />
                    <div className="relative z-10 w-full flex flex-col items-center">
                      <CardHeader className="flex flex-col items-center justify-center space-y-2 p-0 mb-2">
                        <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 via-blue-400 to-purple-400 text-white text-3xl shadow-lg">
                          🎁
                        </span>
                        <CardTitle className="text-xl font-bold text-green-700 dark:text-green-300 text-white">
                          {language === "ar" ? "تجربة مجانية 7 أيام" : "7-Day Free Trial"}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="text-3xl font-extrabold mb-2 text-green-600 dark:text-green-300 text-white">$0</div>
                        <CardDescription className="mb-4 text-base text-muted-foreground font-medium text-white">
                          {language === "ar" ? "جرب جميع المميزات مجانًا لمدة أسبوع" : "Try all features free for 7 days"}
                        </CardDescription>
                        <ul className="list-disc list-inside text-sm text-muted-foreground mb-4 text-white">
                          <li>{language === "ar" ? "كل المميزات متاحة" : "All features included"}</li>
                          <li>{language === "ar" ? "دعم فني أساسي" : "Basic support"}</li>
                          <li>{language === "ar" ? "بدون بطاقة بنكية" : "No credit card required"}</li>
                        </ul>
                        <Button size="lg" className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold shadow-lg mt-2">
                          {language === "ar" ? "ابدأ مجانًا" : "Start Free"}
                        </Button>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
                {/* Small Stores Plan */}
                <motion.div
                  ref={planCardRefs[1]}
                  {...getCardSpotlightProps(1, activePlanIdx, isPlansSectionActive)}
                  variants={fadeZoomBlur}
                  style={{scrollSnapAlign: 'center', minWidth: 320, maxWidth: 340}}
                  onMouseEnter={() => setHoveredPlanIdx(1)}
                  onMouseLeave={() => setHoveredPlanIdx(null)}
                >
                  <Card className="glass-card flex flex-col items-center text-center p-8 rounded-3xl border-0 shadow-xl h-full min-w-[240px] max-w-[320px] mx-auto scale-100 hover:scale-105 transition-transform duration-300 bg-white/80 dark:bg-gray-900/80 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 dark:bg-gray-900/60 rounded-3xl z-0" />
                    <div className="relative z-10 w-full flex flex-col items-center">
                      <CardHeader className="flex flex-col items-center justify-center space-y-2 p-0 mb-2">
                        <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 via-green-400 to-purple-400 text-white text-3xl shadow-lg">
                          🛍️
                        </span>
                        <CardTitle className="text-xl font-bold text-blue-700 dark:text-blue-300 text-white">
                          {language === "ar" ? "المتاجر الصغيرة" : "Small Stores"}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="text-3xl font-extrabold mb-2 text-blue-600 dark:text-blue-300 text-white">$9 / mo</div>
                        <CardDescription className="mb-4 text-base text-muted-foreground font-medium text-white">
                          {language === "ar" ? "حتى 500 محادثة شهريًا، كل المميزات الأساسية" : "Up to 500 conversations/month, all essential features"}
                        </CardDescription>
                        <ul className="list-disc list-inside text-sm text-muted-foreground mb-4 text-white">
                          <li>{language === "ar" ? "500 محادثة شهريًا" : "500 conversations/month"}</li>
                          <li>{language === "ar" ? "دعم فني أساسي" : "Basic support"}</li>
                          <li>{language === "ar" ? "كل المميزات الأساسية" : "All essential features"}</li>
                        </ul>
                        <Button size="lg" className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold shadow-lg mt-2">
                          {language === "ar" ? "اشترك الآن" : "Subscribe Now"}
                        </Button>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
                {/* Medium Stores Plan (Most Popular) */}
                <motion.div
                  ref={planCardRefs[2]}
                  {...getCardSpotlightProps(2, activePlanIdx, isPlansSectionActive)}
                  variants={fadeZoomBlur}
                  style={{scrollSnapAlign: 'center', minWidth: 320, maxWidth: 340}}
                  onMouseEnter={() => setHoveredPlanIdx(2)}
                  onMouseLeave={() => setHoveredPlanIdx(null)}
                >
                  <Card className={`glass-card flex flex-col items-center text-center p-8 rounded-3xl border-0 shadow-2xl h-full min-w-[240px] max-w-[320px] mx-auto scale-105 hover:scale-110 transition-transform duration-300 relative z-10 ${theme === "purewhite" ? "bg-gradient-to-br from-yellow-100 via-orange-100 to-yellow-200 border-4 border-yellow-400" : "bg-gradient-to-br from-purple-100 via-purple-200 to-blue-100 dark:from-purple-900 dark:via-purple-800 dark:to-blue-900 border-4 border-purple-400 dark:border-purple-600"}`}>
                    <CardHeader className="flex flex-col items-center justify-center space-y-2 p-0 mb-2">
                      <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 via-pink-400 to-blue-400 text-white text-3xl shadow-lg">
                        🏪
                      </span>
                      <CardTitle className={`text-xl font-bold ${theme === "purewhite" ? "text-gray-900" : "text-purple-700 dark:text-purple-200 text-white"}`}>
                        {language === "ar" ? "المتاجر المتوسطة" : "Medium Stores"}
                      </CardTitle>
                      <span className={`mt-2 mb-1 text-xs font-bold px-4 py-1 rounded-full shadow z-30 tracking-wide ${theme === "purewhite" ? "bg-gradient-to-r from-yellow-500 to-orange-600 text-gray-900 border border-yellow-600" : "bg-gradient-to-r from-pink-500 to-purple-700 text-white border border-white/50 dark:border-purple-900"}`} style={{letterSpacing: '0.04em'}}>
                        {language === "ar" ? "الأكثر شيوعًا" : "Most Popular"}
                      </span>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className={`text-3xl font-extrabold mb-2 ${theme === "purewhite" ? "text-gray-900" : "text-purple-600 dark:text-purple-200 text-white"}`}>$25 / mo</div>
                      <CardDescription className={`mb-4 text-base font-medium ${theme === "purewhite" ? "text-gray-800" : "text-muted-foreground text-white"}`}>
                        {language === "ar" ? "حتى 3000 محادثة شهريًا، كل المميزات المتقدمة" : "Up to 3,000 conversations/month, all advanced features"}
                      </CardDescription>
                      <ul className={`list-disc list-inside text-sm mb-4 ${theme === "purewhite" ? "text-gray-800" : "text-muted-foreground text-white"}`}>
                        <li>{language === "ar" ? "3,000 محادثة شهريًا" : "3,000 conversations/month"}</li>
                        <li>{language === "ar" ? "دعم فني متقدم" : "Advanced support"}</li>
                        <li>{language === "ar" ? "كل المميزات المتقدمة" : "All advanced features"}</li>
                      </ul>
                      <Button size="lg" className={`w-full font-bold shadow-lg mt-2 ${theme === "purewhite" ? "bg-gradient-to-r from-yellow-500 to-orange-600 text-gray-900 hover:from-yellow-600 hover:to-orange-700" : "bg-gradient-to-r from-purple-500 to-blue-500 text-white"}`}>
                        {language === "ar" ? "اشترك الآن" : "Subscribe Now"}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
                {/* Large Stores Plan */}
                <motion.div
                  ref={planCardRefs[3]}
                  {...getCardSpotlightProps(3, activePlanIdx, isPlansSectionActive)}
                  variants={fadeZoomBlur}
                  style={{scrollSnapAlign: 'center', minWidth: 320, maxWidth: 340}}
                  onMouseEnter={() => setHoveredPlanIdx(3)}
                  onMouseLeave={() => setHoveredPlanIdx(null)}
                >
                  <Card className="glass-card flex flex-col items-center text-center p-8 rounded-3xl border-0 shadow-xl h-full min-w-[240px] max-w-[320px] mx-auto scale-100 hover:scale-105 transition-transform duration-300 bg-white/80 dark:bg-gray-900/80 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 dark:bg-gray-900/60 rounded-3xl z-0" />
                    <div className="relative z-10 w-full flex flex-col items-center">
                      <CardHeader className="flex flex-col items-center justify-center space-y-2 p-0 mb-2">
                        <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-pink-400 via-yellow-400 to-purple-400 text-white text-3xl shadow-lg">
                          🏬
                        </span>
                        <CardTitle className="text-xl font-bold text-pink-700 dark:text-pink-300 text-white">
                          {language === "ar" ? "المتاجر الكبيرة" : "Large Stores"}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="text-3xl font-extrabold mb-2 text-pink-600 dark:text-pink-300 text-white">$49 / mo</div>
                        <CardDescription className="mb-4 text-base text-muted-foreground font-medium text-white">
                          {language === "ar" ? "حتى 10,000 محادثة شهريًا، كل المميزات + دعم VIP" : "Up to 10,000 conversations/month, all features + VIP support"}
                        </CardDescription>
                        <ul className="list-disc list-inside text-sm text-muted-foreground mb-4 text-white">
                          <li>{language === "ar" ? "10,000 محادثة شهريًا" : "10,000 conversations/month"}</li>
                          <li>{language === "ar" ? "دعم VIP أولوية" : "VIP priority support"}</li>
                          <li>{language === "ar" ? "كل المميزات + تخصيص" : "All features + customization"}</li>
                        </ul>
                        <Button size="lg" className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-lg mt-2">
                          {language === "ar" ? "اشترك الآن" : "Subscribe Now"}
                        </Button>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
                {/* Custom Plan */}
                <motion.div
                  ref={planCardRefs[4]}
                  {...getCardSpotlightProps(4, activePlanIdx, isPlansSectionActive)}
                  variants={fadeZoomBlur}
                  style={{scrollSnapAlign: 'center', minWidth: 320, maxWidth: 340}}
                  onMouseEnter={() => setHoveredPlanIdx(4)}
                  onMouseLeave={() => setHoveredPlanIdx(null)}
                >
                  <Card className="glass-card flex flex-col items-center text-center p-8 rounded-3xl border-0 shadow-xl h-full min-w-[240px] max-w-[320px] mx-auto scale-100 hover:scale-105 transition-transform duration-300 bg-white/80 dark:bg-gray-900/80 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 dark:bg-gray-900/60 rounded-3xl z-0" />
                    <div className="relative z-10 w-full flex flex-col items-center">
                      <CardHeader className="flex flex-col items-center justify-center space-y-2 p-0 mb-2">
                        <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-gray-400 via-blue-400 to-purple-400 text-white text-3xl shadow-lg">
                          ⚡
                        </span>
                        <CardTitle className="text-xl font-bold text-gray-700 dark:text-gray-200 text-white">
                          {language === "ar" ? "خطة مخصصة" : "Custom Plan"}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="text-2xl font-extrabold mb-2 text-gray-600 dark:text-gray-200 text-white">Contact Us</div>
                        <CardDescription className="mb-4 text-base text-muted-foreground font-medium text-white">
                          {language === "ar" ? "حلول خاصة للمتاجر الكبيرة أو المتطلبات الخاصة" : "Custom solutions for large stores or special needs"}
                        </CardDescription>
                        <ul className="list-disc list-inside text-sm text-muted-foreground mb-4 text-white">
                          <li>{language === "ar" ? "عدد محادثات غير محدود" : "Unlimited conversations"}</li>
                          <li>{language === "ar" ? "دعم فني مخصص" : "Dedicated support"}</li>
                          <li>{language === "ar" ? "تخصيص كامل للميزات" : "Full feature customization"}</li>
                        </ul>
                        <Button size="lg" className="w-full bg-gradient-to-r from-gray-500 to-purple-500 text-white font-bold shadow-lg mt-2">
                          {language === "ar" ? "تواصل معنا" : "Contact Us"}
                        </Button>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            </div>
            <div className="flex justify-center mt-8 mb-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg px-10 py-4 text-lg rounded-full hover:from-blue-700 hover:to-purple-700"
                onClick={() => navigate("/auth", { state: { tab: "register" } })}
              >
                {language === "ar" ? "ابدأ الآن مجانًا" : "Get Started Free"}
              </Button>
            </div>
            <footer className={`text-center text-xs mt-8 ${theme === "purewhite" ? "text-gray-500" : "text-muted-foreground"}`}>
              {language === "ar"
                ? "جميع الحقوق محفوظة © سارة 2024"
                : "All rights reserved © Sara 2024"}
            </footer>
          </motion.div>
        </div>
      </div>
    </div>
  );
} 