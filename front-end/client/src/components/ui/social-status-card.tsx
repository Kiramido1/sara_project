import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, CheckCircle, XCircle, AlertCircle, Link } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

interface SocialStatusCardProps {
  className?: string;
}

interface SocialAccount {
  platform: 'facebook' | 'instagram';
  connected: boolean;
  username?: string;
  lastMessage?: string;
  unreadCount?: number;
}

export function SocialStatusCard({ className = "" }: SocialStatusCardProps) {
  const { language } = useLanguage();
  const [accounts, setAccounts] = useState<SocialAccount[]>([
    { 
      platform: 'facebook', 
      connected: false,
      username: undefined,
      lastMessage: undefined,
      unreadCount: 0
    },
    { 
      platform: 'instagram', 
      connected: false,
      username: undefined,
      lastMessage: undefined,
      unreadCount: 0
    }
  ]);

  const handleConnect = async (platform: 'facebook' | 'instagram') => {
    // محاكاة عملية الربط
    setAccounts(prev => 
      prev.map(account => 
        account.platform === platform 
          ? { 
              ...account, 
              connected: true, 
              username: platform === 'facebook' ? 'store@facebook.com' : 'store@instagram.com',
              lastMessage: language === "ar" ? "مرحباً، هل لديكم أسئلة؟" : "Hello, do you have any questions?",
              unreadCount: 3
            }
          : account
      )
    );
  };

  const handleDisconnect = async (platform: 'facebook' | 'instagram') => {
    setAccounts(prev => 
      prev.map(account => 
        account.platform === platform 
          ? { ...account, connected: false, username: undefined, lastMessage: undefined, unreadCount: 0 }
          : account
      )
    );
  };

  const getPlatformInfo = (platform: 'facebook' | 'instagram') => {
    switch (platform) {
      case 'facebook':
        return {
          name: language === "ar" ? "فيسبوك" : "Facebook",
          icon: <Facebook className="w-5 h-5" />,
          color: "text-[#1877f2]",
          bgColor: "bg-[#1877f2]/10",
          borderColor: "border-[#1877f2]/20"
        };
      case 'instagram':
        return {
          name: language === "ar" ? "إنستغرام" : "Instagram",
          icon: <Instagram className="w-5 h-5" />,
          color: "text-pink-600",
          bgColor: "bg-pink-500/10",
          borderColor: "border-pink-500/20"
        };
    }
  };

  const connectedAccounts = accounts.filter(account => account.connected);
  const disconnectedAccounts = accounts.filter(account => !account.connected);

  return (
    <Card className={`glass-card border-0 bg-white/60 dark:bg-black/20 ${className}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Link className="w-5 h-5" />
          {language === "ar" ? "حالة ربط الحسابات" : "Account Linking Status"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* الحسابات المرتبطة */}
        {connectedAccounts.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">
              {language === "ar" ? "الحسابات المرتبطة" : "Connected Accounts"}
            </h4>
            {connectedAccounts.map((account) => {
              const platformInfo = getPlatformInfo(account.platform);
              
              return (
                <div key={account.platform} className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${platformInfo.bgColor} ${platformInfo.borderColor} border`}>
                      {platformInfo.icon}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">
                        {platformInfo.name}
                      </div>
                      {account.username && (
                        <div className="text-sm text-muted-foreground">
                          {account.username}
                        </div>
                      )}
                      {account.lastMessage && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {language === "ar" ? "آخر رسالة:" : "Last message:"} {account.lastMessage}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {account.unreadCount && account.unreadCount > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {account.unreadCount}
                      </Badge>
                    )}
                    <div className="flex items-center space-x-1 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {language === "ar" ? "مرتبط" : "Connected"}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDisconnect(account.platform)}
                      className="glass-card border-0 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:bg-red-500/20 dark:hover:bg-red-500/30 dark:text-red-400"
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      {language === "ar" ? "إلغاء" : "Disconnect"}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* الحسابات غير المرتبطة */}
        {disconnectedAccounts.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">
              {language === "ar" ? "الحسابات غير المرتبطة" : "Disconnected Accounts"}
            </h4>
            {disconnectedAccounts.map((account) => {
              const platformInfo = getPlatformInfo(account.platform);
              
              return (
                <div key={account.platform} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-900/20 border border-gray-200 dark:border-gray-800">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${platformInfo.bgColor} ${platformInfo.borderColor} border`}>
                      {platformInfo.icon}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">
                        {platformInfo.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {language === "ar" ? "غير مرتبط" : "Not connected"}
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => handleConnect(account.platform)}
                    className="glass-card border-0 bg-blue-600/20 hover:bg-blue-600/30 text-blue-900 dark:bg-blue-900/50 dark:hover:bg-blue-900/70 dark:text-white backdrop-blur-md shadow border border-blue-300/30 dark:border-blue-900/30 transition-all"
                  >
                    <Link className="w-4 h-4 mr-1" />
                    {language === "ar" ? "ربط الآن" : "Connect Now"}
                  </Button>
                </div>
              );
            })}
          </div>
        )}

        {/* رسالة تحفيزية */}
        {connectedAccounts.length === 0 && (
          <div className="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <div className="flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-800 dark:text-blue-200">
                <p className="font-medium mb-1">
                  {language === "ar" ? "ربط الحسابات مطلوب" : "Account Linking Required"}
                </p>
                <p>
                  {language === "ar" 
                    ? "قم بربط حساباتك مع فيسبوك وإنستغرام لبدء تلقي الرسائل والرد عليها تلقائياً."
                    : "Link your accounts with Facebook and Instagram to start receiving and auto-responding to messages."
                  }
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
} 