import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Bell, X } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

interface SocialNotificationProps {
  className?: string;
}

export function SocialNotification({ className = "" }: SocialNotificationProps) {
  const { language } = useLanguage();
  const [showNotification, setShowNotification] = useState(false);
  const [connectedAccounts, setConnectedAccounts] = useState<{
    facebook: boolean;
    instagram: boolean;
  }>({
    facebook: false,
    instagram: false
  });

  useEffect(() => {
    // تحقق من حالة ربط الحسابات عند تحميل المكون
    const checkAccountStatus = () => {
      // في التطبيق الحقيقي، هنا سيتم التحقق من قاعدة البيانات
      const hasConnectedAccounts = connectedAccounts.facebook || connectedAccounts.instagram;
      setShowNotification(!hasConnectedAccounts);
    };

    checkAccountStatus();
  }, [connectedAccounts]);

  const handleConnectAccount = (platform: 'facebook' | 'instagram') => {
    // محاكاة عملية ربط الحساب
    setConnectedAccounts(prev => ({
      ...prev,
      [platform]: true
    }));
    setShowNotification(false);
  };

  const handleDismiss = () => {
    setShowNotification(false);
  };

  if (!showNotification) {
    return null;
  }

  return (
    <div className={`fixed top-20 right-4 z-50 max-w-sm ${className}`}>
      <div className="glass-card border-0 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 shadow-lg">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <Bell className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
              {language === "ar" ? "ربط الحسابات مطلوب" : "Account Linking Required"}
            </p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
              {language === "ar" 
                ? "قم بربط حساباتك مع فيسبوك وإنستغرام لبدء تلقي الرسائل."
                : "Link your accounts with Facebook and Instagram to start receiving messages."
              }
            </p>
            <div className="flex items-center space-x-2 mt-3">
              <Button
                size="sm"
                onClick={() => handleConnectAccount('facebook')}
                className="glass-card border-0 bg-[#1877f2]/20 hover:bg-[#1877f2]/30 text-[#1877f2] dark:bg-[#1877f2]/50 dark:hover:bg-[#1877f2]/70 dark:text-white backdrop-blur-md shadow border border-[#1877f2]/30 dark:border-[#1877f2]/30 transition-all"
              >
                <Facebook className="w-4 h-4 mr-1" />
                {language === "ar" ? "فيسبوك" : "Facebook"}
              </Button>
              <Button
                size="sm"
                onClick={() => handleConnectAccount('instagram')}
                className="glass-card border-0 bg-gradient-to-r from-pink-500/20 via-red-500/20 to-yellow-500/20 hover:from-pink-500/30 hover:via-red-500/30 hover:to-yellow-500/30 text-pink-600 dark:from-pink-500/50 dark:via-red-500/50 dark:to-yellow-500/50 dark:hover:from-pink-500/70 dark:hover:via-red-500/70 dark:hover:to-yellow-500/70 dark:text-white backdrop-blur-md shadow border border-pink-300/30 dark:border-pink-900/30 transition-all"
              >
                <Instagram className="w-4 h-4 mr-1" />
                {language === "ar" ? "إنستغرام" : "Instagram"}
              </Button>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDismiss}
            className="flex-shrink-0 text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-200"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
} 