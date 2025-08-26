import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Facebook, Instagram, Link, Unlink, CheckCircle, AlertCircle } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

interface AccountLinkingProps {
  className?: string;
}

interface LinkedAccount {
  platform: 'facebook' | 'instagram';
  connected: boolean;
  username?: string;
  lastSync?: string;
}

export function AccountLinking({ className = "" }: AccountLinkingProps) {
  const { language } = useLanguage();
  const [linkedAccounts, setLinkedAccounts] = useState<LinkedAccount[]>([
    { platform: 'facebook', connected: false },
    { platform: 'instagram', connected: false }
  ]);

  const [isLoading, setIsLoading] = useState(false);

  const handleLinkAccount = async (platform: 'facebook' | 'instagram') => {
    setIsLoading(true);
    
    try {
      // محاكاة عملية ربط الحساب
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setLinkedAccounts(prev => 
        prev.map(account => 
          account.platform === platform 
            ? { 
                ...account, 
                connected: true, 
                username: platform === 'facebook' ? 'user@facebook.com' : 'user@instagram.com',
                lastSync: new Date().toLocaleDateString()
              }
            : account
        )
      );
    } catch (error) {
      console.error('Error linking account:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnlinkAccount = async (platform: 'facebook' | 'instagram') => {
    setIsLoading(true);
    
    try {
      // محاكاة عملية إلغاء ربط الحساب
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLinkedAccounts(prev => 
        prev.map(account => 
          account.platform === platform 
            ? { ...account, connected: false, username: undefined, lastSync: undefined }
            : account
        )
      );
    } catch (error) {
      console.error('Error unlinking account:', error);
    } finally {
      setIsLoading(false);
    }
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

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          {language === "ar" ? "ربط الحسابات" : "Account Linking"}
        </h3>
        <Badge variant="secondary" className="text-xs">
          {language === "ar" ? "متجر" : "Store"}
        </Badge>
      </div>

      <div className="space-y-3">
        {linkedAccounts.map((account) => {
          const platformInfo = getPlatformInfo(account.platform);
          
          return (
            <Card key={account.platform} className="glass-card border-0 bg-white/60 dark:bg-black/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${platformInfo.bgColor} ${platformInfo.borderColor} border`}>
                      {platformInfo.icon}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">
                        {platformInfo.name}
                      </div>
                      {account.connected && account.username && (
                        <div className="text-sm text-muted-foreground">
                          {account.username}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    {account.connected ? (
                      <>
                        <div className="flex items-center space-x-1 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {language === "ar" ? "مرتبط" : "Connected"}
                          </span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUnlinkAccount(account.platform)}
                          disabled={isLoading}
                          className="glass-card border-0 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:bg-red-500/20 dark:hover:bg-red-500/30 dark:text-red-400"
                        >
                          <Unlink className="w-4 h-4 mr-1" />
                          {language === "ar" ? "إلغاء الربط" : "Unlink"}
                        </Button>
                      </>
                    ) : (
                      <Button
                        onClick={() => handleLinkAccount(account.platform)}
                        disabled={isLoading}
                        className="glass-card border-0 bg-blue-600/20 hover:bg-blue-600/30 text-blue-900 dark:bg-blue-900/50 dark:hover:bg-blue-900/70 dark:text-white backdrop-blur-md shadow border border-blue-300/30 dark:border-blue-900/30 transition-all"
                      >
                        <Link className="w-4 h-4 mr-1" />
                        {language === "ar" ? "ربط الحساب" : "Link Account"}
                      </Button>
                    )}
                  </div>
                </div>

                {account.connected && account.lastSync && (
                  <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>
                        {language === "ar" ? "آخر مزامنة:" : "Last sync:"}
                      </span>
                      <span>{account.lastSync}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <div className="flex items-start space-x-2">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800 dark:text-blue-200">
            <p className="font-medium mb-1">
              {language === "ar" ? "معلومات مهمة" : "Important Information"}
            </p>
            <p>
              {language === "ar" 
                ? "ربط حساباتك مع فيسبوك وإنستغرام يسمح للنظام بالرد على العملاء تلقائياً من خلال هذه المنصات."
                : "Linking your accounts with Facebook and Instagram allows the system to automatically respond to customers through these platforms."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 