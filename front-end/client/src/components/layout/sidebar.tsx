import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";
import { useEffect, useState, useRef, useCallback, useLayoutEffect } from "react";
import { 
  Bot, 
  BarChart3, 
  Store, 
  CreditCard, 
  MessageSquare, 
  Brain, 
  TrendingUp,
  BookOpen,
  Ticket,
  Bell,
  MessageCircle,
  Palette,
  UserCog,
  Settings,
  Home,
  Gift,
  Video,
  Sparkles,
  Users,
  Link
} from "lucide-react";

// Sidebar items with translation keys
const allSidebarItems = [
  {
    titleKey: "dashboard",
    href: "/",
    icon: Home
  },
  {
    titleKey: "stores",
    href: "/stores",
    icon: Store
  },
  {
    titleKey: "subscriptions",
    href: "/subscriptions",
    icon: CreditCard
  },
  {
    titleKey: "messages",
    href: "/messages",
    icon: MessageSquare
  },
  {
    titleKey: "ai_replies",
    href: "/ai-replies",
    icon: Brain
  },
  {
    titleKey: "analytics",
    href: "/analytics",
    icon: TrendingUp
  },
  {
    titleKey: "notifications",
    href: "/notifications",
    icon: Bell
  },
  {
    titleKey: "admins",
    href: "/admins",
    icon: UserCog
  },
  {
    titleKey: "tickets",
    href: "/tickets",
    icon: Ticket
  },
  {
    titleKey: "knowledge_base",
    href: "/knowledge-base",
    icon: BookOpen
  },
  {
    titleKey: "tutorials",
    href: "/tutorials",
    icon: Video
  },
  {
    titleKey: "feedback",
    href: "/feedback",
    icon: MessageCircle
  },
  {
    titleKey: "invites_offers",
    href: "/invites-offers",
    icon: Gift
  },
  {
    titleKey: "settings",
    href: "/system-settings",
    icon: Settings
  }
];

interface SidebarProps {
  userRole?: string | null;
}

export function Sidebar({ userRole }: SidebarProps) {
  const { t, language } = useLanguage();
  // إذا كان صاحب متجر، اعرض خيارات التكامل، الردود الذكي، لوحة تحكم المتجر، قاعدة المعرفة، نظام التذاكر، الإشعارات
  const sidebarItems = userRole === 'store_owner'
    ? [
        {
          titleKey: 'integration',
          href: '/store-dashboard',
          icon: Link
        },
        {
          titleKey: 'ai_agent',
          href: '/ai-agent',
          icon: Bot
        },
        {
          titleKey: 'store_analytics',
          href: '/store-analytics',
          icon: BarChart3
        },
        {
          titleKey: 'store_knowledge',
          href: '/store-knowledge',
          icon: BookOpen
        },
        {
          titleKey: 'store_tickets',
          href: '/store-tickets',
          icon: Ticket
        },
        {
          titleKey: 'store_notifications',
          href: '/store-notifications',
          icon: Bell
        },
        {
          titleKey: 'store_ai_training',
          href: '/store-ai-training',
          icon: Brain
        },
        {
          titleKey: 'store_products',
          href: '/store-products',
          icon: Store
        },
        {
          titleKey: 'store_conversations',
          href: '/store-conversations',
          icon: MessageCircle
        },
        {
          titleKey: 'store_customers',
          href: '/store-customers',
          icon: Users
        },
        {
          titleKey: 'store_settings',
          href: '/store-settings',
          icon: Settings
        }
      ]
    : allSidebarItems;
  const location = useLocation();
  const [isCentralNotificationsEnabled, setIsCentralNotificationsEnabled] = useState(() => typeof window !== 'undefined' && localStorage.getItem('centralNotifications') === 'true');
  const [glow, setGlow] = useState(false);

  // --- Fluid Liquid Glass Effect State ---
  // اجعل selectedIndex يبدأ على زر الهوم دائماً عند أول تحميل
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [liquidStyle, setLiquidStyle] = useState({ top: 0, height: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | HTMLAnchorElement | null)[]>([]);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  // وظيفة احترافية لإعادة حساب موضع الفقاعة مع retry ذكي
  const updateLiquidPosition = useCallback((retries = 12) => {
    if (
      selectedIndex !== -1 &&
      itemRefs.current[selectedIndex] &&
      itemRefs.current.every((el, idx) => idx > sidebarItems.length - 1 || el !== null)
    ) {
      const el = itemRefs.current[selectedIndex];
      if (el) {
        const { offsetTop, offsetHeight } = el;
        // إذا كان الموضع مضبوط أو انتهت المحاولات، اعتمد القيمة
        if ((offsetHeight > 0 && offsetTop >= 0) || retries <= 0) {
          setLiquidStyle({ top: offsetTop, height: offsetHeight });
        } else {
          // أعد المحاولة في الإطار التالي
          window.requestAnimationFrame(() => updateLiquidPosition(retries - 1));
        }
      }
    }
  }, [selectedIndex, sidebarItems.length]);

  // دالة وسيطة للـ resize event
  const handleResize = useCallback(() => {
    updateLiquidPosition();
  }, [updateLiquidPosition]);

  // اجعل selectedIndex يتزامن مع المسار الحالي دائماً، وإذا لم يوجد، اجعله 0 (الهوم)
  useEffect(() => {
    const idx = sidebarItems.findIndex(item => item.href === location.pathname);
    setSelectedIndex(idx === -1 ? 0 : idx);
  }, [location.pathname]);

  // صفّر موضع الفقاعة عند تغيير عدد العناصر أو المسار
  useEffect(() => {
    setLiquidStyle({ top: 0, height: 0 });
  }, [sidebarItems.length, selectedIndex]);

  // استخدم useLayoutEffect لحساب موضع الفقاعة بعد رسم الـ DOM مباشرة
  useLayoutEffect(() => {
    updateLiquidPosition();
    if (selectedIndex !== -1 && itemRefs.current[selectedIndex]) {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }
      resizeObserverRef.current = new window.ResizeObserver(() => {
        updateLiquidPosition();
      });
      resizeObserverRef.current.observe(itemRefs.current[selectedIndex]!);
    }
    window.addEventListener('resize', handleResize);
    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [selectedIndex, updateLiquidPosition, handleResize]);

  // معالجة حالة أول تحميل: إعادة المحاولة الذكية
  useEffect(() => {
    if (selectedIndex !== -1 && itemRefs.current[selectedIndex]) {
      const el = itemRefs.current[selectedIndex];
      if (el && (liquidStyle.top === 0 && el.offsetTop !== 0)) {
        // أعد المحاولة الذكية
        updateLiquidPosition(8);
      }
    }
    // أيضًا أعد المحاولة عند تغير عدد العناصر (مثلاً بعد تسجيل دخول/خروج)
  }, [selectedIndex, liquidStyle.top, updateLiquidPosition, sidebarItems.length]);

  useEffect(() => {
    const handler = () => {
      setIsCentralNotificationsEnabled(localStorage.getItem('centralNotifications') === 'true');
    };
    window.addEventListener('storage', handler);
    // دعم التحديث الفوري عند تغير نفس الصفحة
    window.addEventListener('centralNotificationsChanged', handler);
    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener('centralNotificationsChanged', handler);
    };
  }, []);

  useEffect(() => {
    if (isCentralNotificationsEnabled) {
      setGlow(true);
      const timeout = setTimeout(() => setGlow(false), 1500);
      return () => clearTimeout(timeout);
    } else {
      setGlow(false);
    }
  }, [isCentralNotificationsEnabled]);

  return (
    <div className="w-20 glass-card rounded-r-3xl m-4 mr-0 p-4 flex flex-col items-center h-[96vh] max-h-[96vh] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-300 scrollbar-track-transparent select-none">
      {/* Sara Logo */}
      <div className="flex flex-col items-center space-y-2 mb-8">
        <img 
          src="/attached_assets/Subject.png" 
          alt="Sara Logo" 
          className="w-12 h-12 object-contain rounded-full shadow-[0_0_24px_6px_rgba(162,89,255,0.18)]" 
          style={{ boxShadow: '0 0 32px 8px rgba(162,89,255,0.18), 0 0 12px 2px rgba(255,102,196,0.12)' }}
        />
        <span
          className="mt-1 text-[1.35rem] font-extrabold tracking-wide"
          style={{
            fontFamily: language === 'ar' ? 'Cairo, Tajawal, Arial, sans-serif' : 'Montserrat, Poppins, Arial, sans-serif',
            color: '#1e3a8a', // deep blue
            fontWeight: 900,
            letterSpacing: language === 'ar' ? '0.01em' : '0.08em',
            direction: language === 'ar' ? 'rtl' : 'ltr',
          }}
        >
          {language === 'ar' ? 'سارة' : 'Sara'}
        </span>
      </div>

      {/* Navigation Items */}
      <nav className="relative" ref={navRef}>
        {/* Fluid Liquid Glass Effect - only if a valid item is selected */}
        {selectedIndex !== -1 && itemRefs.current[selectedIndex] && liquidStyle.height > 0 && (
          <div
            className="liquidGlass-wrapper absolute left-0 w-12"
            style={{
              top: liquidStyle.top,
              height: liquidStyle.height,
              zIndex: 1,
            }}
          >
            <div className="liquidGlass-effect pointer-events-none"></div>
            <div className="liquidGlass-tint pointer-events-none"></div>
            <div className="liquidGlass-shine pointer-events-none"></div>
          </div>
        )}
        {sidebarItems.map((item, idx) => {
          const IconComponent = item.icon;
          console.log('Sidebar IconComponent:', IconComponent, 'for', item.titleKey);
          const isNotifications = item.titleKey === 'notifications';
          return (
            <NavLink
              key={item.href}
              to={item.href}
              end
              className={({ isActive }) =>
                cn(
                  'sidebar-nav-btn flex items-center justify-center w-12 h-12 rounded-full relative group overflow-visible',
                  idx === selectedIndex
                    ? 'z-2'
                    : 'hover:bg-white/10 text-foreground hover:scale-105',
                  isNotifications ? '' : ''
                )
              }
              ref={el => itemRefs.current[idx] = el}
              onClick={() => {
                if (selectedIndex !== idx) setSelectedIndex(idx);
              }}
            >
              {({ isActive }: { isActive: boolean }) => (
                <>
                  {isActive ? (
                    <span className="liquidGlass-text flex items-center justify-center w-full h-full">
                      <IconComponent className="w-5 h-5" />
                    </span>
                  ) : (
                    <IconComponent className="w-5 h-5" />
                  )}
                  {/* Tooltip */}
                  <div className="absolute left-full ml-2 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-medium text-foreground opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-lg">
                    {item.titleKey === 'integration'
                      ? (language === 'ar' ? 'التكامل مع Instagram / Facebook' : 'Integrations (Instagram / Facebook)')
                      : item.titleKey === 'ai_agent'
                        ? (language === 'ar' ? 'نظام الردود الذكي' : 'AI Chat Agent')
                        : item.titleKey === 'store_analytics'
                          ? (language === 'ar' ? 'لوحة تحكم المتجر' : 'Store Dashboard')
                          : item.titleKey === 'store_knowledge'
                            ? (language === 'ar' ? 'قاعدة المعرفة والردود الجاهزة' : 'Knowledge Base & AI Training')
                            : item.titleKey === 'store_tickets'
                              ? (language === 'ar' ? 'نظام التذاكر' : 'Ticketing System')
                              : item.titleKey === 'store_notifications'
                                ? (language === 'ar' ? 'الإشعارات والتنبيهات' : 'Notifications & Alerts')
                                : item.titleKey === 'store_ai_training'
                                  ? (language === 'ar' ? 'التعليم المستمر للذكاء الاصطناعي' : 'AI Continuous Training')
                                  : item.titleKey === 'store_products'
                                    ? (language === 'ar' ? 'إدارة المنتجات' : 'Product Management')
                                    : item.titleKey === 'store_conversations'
                                      ? (language === 'ar' ? 'إدارة المحادثات' : 'Conversations Management')
                                      : item.titleKey === 'store_customers'
                                        ? (language === 'ar' ? 'تصنيف العملاء' : 'Customer Segmentation')
                                        : t(item.titleKey)}
                  </div>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
