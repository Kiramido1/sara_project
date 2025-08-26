import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';
import { Check, Star } from "lucide-react";

interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  userRole: string;
}

const plans = [
  {
    id: "free-trial",
    name: { ar: "تجربة مجانية 7 أيام", en: "7-Day Free Trial" },
    price: "$0",
    period: { ar: "لمدة أسبوع", en: "for 7 days" },
    description: { ar: "جرب جميع المميزات مجانًا لمدة أسبوع", en: "Try all features free for 7 days" },
    features: [
      { ar: "كل المميزات متاحة", en: "All features included" },
      { ar: "دعم فني أساسي", en: "Basic support" },
      { ar: "بدون بطاقة بنكية", en: "No credit card required" },
      { ar: "إدارة العملاء", en: "Customer management" },
      { ar: "الرد الآلي", en: "Auto-replies" },
      { ar: "لوحة التحكم", en: "Dashboard" }
    ],
    color: "from-green-500 to-blue-500",
    icon: "🎁",
    popular: false
  },
  {
    id: "small-stores",
    name: { ar: "المتاجر الصغيرة", en: "Small Stores" },
    price: "$9",
    period: { ar: "/ شهرياً", en: "/ month" },
    description: { ar: "حتى 500 محادثة شهريًا، كل المميزات الأساسية", en: "Up to 500 conversations/month, all essential features" },
    features: [
      { ar: "500 محادثة شهريًا", en: "500 conversations/month" },
      { ar: "دعم فني أساسي", en: "Basic support" },
      { ar: "كل المميزات الأساسية", en: "All essential features" },
      { ar: "إدارة العملاء", en: "Customer management" },
      { ar: "الرد الآلي", en: "Auto-replies" },
      { ar: "لوحة التحكم", en: "Dashboard" },
      { ar: "قاعدة المعرفة", en: "Knowledge base" }
    ],
    color: "from-blue-500 to-green-500",
    icon: "🛍️",
    popular: false
  },
  {
    id: "medium-stores",
    name: { ar: "المتاجر المتوسطة", en: "Medium Stores" },
    price: "$25",
    period: { ar: "/ شهرياً", en: "/ month" },
    description: { ar: "حتى 3000 محادثة شهريًا، كل المميزات المتقدمة", en: "Up to 3,000 conversations/month, all advanced features" },
    features: [
      { ar: "3,000 محادثة شهريًا", en: "3,000 conversations/month" },
      { ar: "دعم فني متقدم", en: "Advanced support" },
      { ar: "كل المميزات المتقدمة", en: "All advanced features" },
      { ar: "إدارة العملاء", en: "Customer management" },
      { ar: "الرد الآلي المتقدم", en: "Advanced auto-replies" },
      { ar: "لوحة التحكم المتقدمة", en: "Advanced dashboard" },
      { ar: "قاعدة المعرفة", en: "Knowledge base" },
      { ar: "نظام التذاكر", en: "Ticketing system" },
      { ar: "التحليلات المتقدمة", en: "Advanced analytics" }
    ],
    color: "from-purple-500 to-pink-500",
    icon: "🏪",
    popular: true
  },
  {
    id: "large-stores",
    name: { ar: "المتاجر الكبيرة", en: "Large Stores" },
    price: "$49",
    period: { ar: "/ شهرياً", en: "/ month" },
    description: { ar: "حتى 10,000 محادثة شهريًا، كل المميزات + دعم VIP", en: "Up to 10,000 conversations/month, all features + VIP support" },
    features: [
      { ar: "10,000 محادثة شهريًا", en: "10,000 conversations/month" },
      { ar: "دعم VIP أولوية", en: "VIP priority support" },
      { ar: "كل المميزات + تخصيص", en: "All features + customization" },
      { ar: "إدارة العملاء المتقدمة", en: "Advanced customer management" },
      { ar: "الذكاء الاصطناعي المتقدم", en: "Advanced AI" },
      { ar: "لوحة التحكم الكاملة", en: "Full dashboard" },
      { ar: "قاعدة المعرفة المتقدمة", en: "Advanced knowledge base" },
      { ar: "نظام التذاكر المتقدم", en: "Advanced ticketing" },
      { ar: "التحليلات الشاملة", en: "Comprehensive analytics" },
      { ar: "التخصيص الكامل", en: "Full customization" }
    ],
    color: "from-pink-500 to-purple-500",
    icon: "🏬",
    popular: false
  }
];

export default function SelectPlan() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [registrationData, setRegistrationData] = useState<RegistrationData | null>(null);
  const [isExistingUser, setIsExistingUser] = useState(false);

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
    const userRole = localStorage.getItem("userRole");
    
    if (isAuthenticated && userRole === "store_owner") {
      // Existing user - just show plan selection
      setIsExistingUser(true);
      setRegistrationData({
        firstName: "المستخدم", // Default name for existing users
        lastName: "",
        email: "",
        phone: "",
        userRole: "store_owner"
      });
    } else {
      // New user - get registration data
      const data = localStorage.getItem("registrationData");
      if (data) {
        setRegistrationData(JSON.parse(data));
      } else {
        // Redirect to auth if no registration data
        navigate("/auth");
      }
    }
  }, [navigate]);

  const handlePlanSelect = async (planId: string) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Save selected plan
      localStorage.setItem("selectedPlan", planId);
      
      if (isExistingUser) {
        // For existing users, just update the plan and go back to dashboard
        navigate("/store-dashboard");
      } else {
        // For new users, set authentication and redirect
        localStorage.setItem("userRole", "store_owner");
        localStorage.setItem("isAuthenticated", "true");
        navigate("/store-info-form");
      }
    } catch (error) {
      console.error("Error selecting plan:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!registrationData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">
            {language === "ar" ? "جاري التحميل..." : "Loading..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF0080] via-[#FFD6FF] to-[#C6ACFF] dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {isExistingUser 
              ? (language === "ar" ? "تغيير خطة الاشتراك" : "Change Subscription Plan")
              : `${language === "ar" ? "مرحباً" : "Welcome"}, ${registrationData.firstName}!`
            }
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            {language === "ar" 
              ? "اختر الخطة التي تناسب حجم متجرك واحتياجاتك. يمكنك تغيير خطتك في أي وقت."
              : "Choose the plan that fits your store size and needs. You can change your plan anytime."
            }
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <Card className={`glass-card h-full border-0 shadow-xl backdrop-blur-xl bg-white/10 dark:bg-black/10 transition-all duration-300 hover:scale-105 ${
                selectedPlan === plan.id ? 'ring-4 ring-purple-400' : ''
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {language === "ar" ? "الأكثر شيوعاً" : "Most Popular"}
                    </div>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                    {plan.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-white">
                    {plan.name[language]}
                  </CardTitle>
                  <div className="text-3xl font-bold text-white">
                    {plan.price}
                    <span className="text-lg font-normal text-white/70">
                      {plan.period[language]}
                    </span>
                  </div>
                  <CardDescription className="text-white/80">
                    {plan.description[language]}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-white/90 text-sm">{feature[language]}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    onClick={() => handlePlanSelect(plan.id)}
                    disabled={isLoading}
                    className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-bold py-3 rounded-lg transition-all duration-300 ${
                      selectedPlan === plan.id ? 'ring-2 ring-white' : ''
                    }`}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        {language === "ar" ? "جاري التحميل..." : "Loading..."}
                      </div>
                    ) : (
                      language === "ar" ? "اختيار هذه الخطة" : "Choose This Plan"
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <p className="text-white/70 mb-4">
            {language === "ar" 
              ? "جميع الخطط تشمل تجربة مجانية لمدة 7 أيام. يمكنك الإلغاء في أي وقت."
              : "All plans include a 7-day free trial. You can cancel anytime."
            }
          </p>
          <Button
            variant="outline"
            onClick={() => navigate("/auth")}
            className="border-white/30 text-white hover:bg-white/10"
          >
            {language === "ar" ? "العودة لتسجيل الدخول" : "Back to Login"}
          </Button>
        </motion.div>
      </div>
    </div>
  );
} 