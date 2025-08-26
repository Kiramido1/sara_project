
import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, Database, Mail, Shield, Bell, Globe, Facebook, Instagram } from "lucide-react";
import { AccountLinking } from "@/components/ui/account-linking";

export default function SystemSettings() {
  const { t } = useLanguage();
  const [settings, setSettings] = useState({
    siteName: "منصة إدارة المتاجر",
    adminEmail: "admin@example.com",
    enableNotifications: true,
    enableBackups: true,
    maxStores: 1000,
    defaultLanguage: "ar",
    maintenanceMode: false,
    autoBackupInterval: "daily"
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // Handle save logic here
    console.log("Settings saved:", settings);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Settings className="w-8 h-8 text-gray-600" />
          {t("system_settings")}
        </h1>
        <Button onClick={handleSave} className="glass-card border-0 bg-blue-600/20 hover:bg-blue-600/30 text-blue-900 dark:bg-blue-900/50 dark:hover:bg-blue-900/70 dark:text-white backdrop-blur-md shadow border border-blue-300/30 dark:border-blue-900/30 transition-all">
          {t("save")}
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6 glass-card border-0 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="general">عام</TabsTrigger>
          <TabsTrigger value="integrations">الربط مع المنصات</TabsTrigger>
          <TabsTrigger value="account-linking">ربط الحسابات</TabsTrigger>
          <TabsTrigger value="security">الأمان</TabsTrigger>
          <TabsTrigger value="notifications">الإشعارات</TabsTrigger>
          <TabsTrigger value="backup">النسخ الاحتياطي</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card className="glass-card border-0 bg-white/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                الإعدادات العامة
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="siteName">اسم الموقع</Label>
                <Input
                  id="siteName"
                  value={settings.siteName}
                  onChange={(e) => handleSettingChange("siteName", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminEmail">البريد الإلكتروني للإدارة</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={settings.adminEmail}
                  onChange={(e) => handleSettingChange("adminEmail", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxStores">الحد الأقصى للمتاجر</Label>
                <Input
                  id="maxStores"
                  type="number"
                  value={settings.maxStores}
                  onChange={(e) => handleSettingChange("maxStores", parseInt(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="defaultLanguage">اللغة الافتراضية</Label>
                <Select
                  value={settings.defaultLanguage}
                  onValueChange={(value) => handleSettingChange("defaultLanguage", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ar">العربية</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="maintenanceMode">وضع الصيانة</Label>
                <Switch
                  id="maintenanceMode"
                  checked={settings.maintenanceMode}
                  onCheckedChange={(checked) => handleSettingChange("maintenanceMode", checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card className="glass-card border-0 bg-white/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                الربط مع المنصات
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Facebook Integration */}
                <PlatformConnectButton
                  platform="facebook"
                  label="ربط مع فيسبوك"
                  icon={<Facebook className="w-6 h-6" />}
                  color="glass-card border-0 bg-[#1877f2]/20 hover:bg-[#1877f2]/30 text-[#1877f2] dark:bg-[#1877f2]/50 dark:hover:bg-[#1877f2]/70 dark:text-white backdrop-blur-md shadow border border-[#1877f2]/30 dark:border-[#1877f2]/30 transition-all"
                  glassColor="bg-[#1877f2]/20 dark:bg-[#1877f2]/30"
                />
                {/* Instagram Integration */}
                <PlatformConnectButton
                  platform="instagram"
                  label="ربط مع انستجرام"
                  icon={<Instagram className="w-6 h-6" />}
                  color="glass-card border-0 bg-gradient-to-r from-pink-500/20 via-red-500/20 to-yellow-500/20 hover:from-pink-500/30 hover:via-red-500/30 hover:to-yellow-500/30 text-pink-600 dark:from-pink-500/50 dark:via-red-500/50 dark:to-yellow-500/50 dark:hover:from-pink-500/70 dark:hover:via-red-500/70 dark:hover:to-yellow-500/70 dark:text-white backdrop-blur-md shadow border border-pink-300/30 dark:border-pink-900/30 transition-all"
                  glassColor="bg-pink-500/20 dark:bg-pink-500/30"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account-linking">
          <Card className="glass-card border-0 bg-white/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                ربط الحسابات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AccountLinking />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="glass-card border-0 bg-white/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                إعدادات الأمان
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>كلمة المرور الافتراضية للمدراء الجدد</Label>
                <Input type="password" placeholder="********" />
              </div>

              <div className="space-y-2">
                <Label>مدة انتهاء الجلسة (بالدقائق)</Label>
                <Input type="number" placeholder="60" />
              </div>

              <div className="flex items-center justify-between">
                <Label>تفعيل المصادقة الثنائية</Label>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <Label>تسجيل محاولات تسجيل الدخول</Label>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="glass-card border-0 bg-white/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                إعدادات الإشعارات
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>تفعيل الإشعارات</Label>
                <Switch
                  checked={settings.enableNotifications}
                  onCheckedChange={(checked) => handleSettingChange("enableNotifications", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>إشعارات البريد الإلكتروني</Label>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <Label>إشعارات التذاكر الجديدة</Label>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <Label>إشعارات انتهاء الاشتراكات</Label>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backup">
          <Card className="glass-card border-0 bg-white/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                النسخ الاحتياطي
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>تفعيل النسخ الاحتياطي التلقائي</Label>
                <Switch
                  checked={settings.enableBackups}
                  onCheckedChange={(checked) => handleSettingChange("enableBackups", checked)}
                />
              </div>

              <div className="space-y-2">
                <Label>فترة النسخ الاحتياطي</Label>
                <Select
                  value={settings.autoBackupInterval}
                  onValueChange={(value) => handleSettingChange("autoBackupInterval", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">كل ساعة</SelectItem>
                    <SelectItem value="daily">يومياً</SelectItem>
                    <SelectItem value="weekly">أسبوعياً</SelectItem>
                    <SelectItem value="monthly">شهرياً</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 glass-card border-0 bg-gray-200/40 hover:bg-gray-300/60 text-gray-900 dark:bg-gray-900/50 dark:hover:bg-gray-900/70 dark:text-white backdrop-blur-md shadow border border-gray-300/30 dark:border-gray-900/30 transition-all">
                  إنشاء نسخة احتياطية الآن
                </Button>
                <Button variant="outline" className="flex-1 glass-card border-0 bg-gray-200/40 hover:bg-gray-300/60 text-gray-900 dark:bg-gray-900/50 dark:hover:bg-gray-900/70 dark:text-white backdrop-blur-md shadow border border-gray-300/30 dark:border-gray-900/30 transition-all">
                  استعادة من نسخة احتياطية
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// زرار ربط المنصة (كمكون داخلي)
function PlatformConnectButton({ platform, label, icon, color, glassColor }: { platform: string, label: string, icon: React.ReactNode, color: string, glassColor: string }) {
  const [connected, setConnected] = useState(false);
  return (
    <div className={`flex-1 flex flex-col items-center justify-center p-6 rounded-2xl shadow-lg ${glassColor} glass-card border-0 transition-all`}>
      <div className={`w-14 h-14 flex items-center justify-center rounded-full mb-4 shadow-lg ${color}`}>{icon}</div>
      <div className="font-bold text-lg text-foreground mb-2">{label}</div>
      <Button
        className={`w-full mt-2 glass-card border-0 font-semibold py-2 px-4 rounded-xl transition-all backdrop-blur-md shadow-md
          ${connected
            ? 'bg-green-500/80 text-white hover:bg-green-600/90'
            : 'bg-white/70 text-blue-900 dark:bg-blue-900/30 dark:text-white hover:bg-white/80 dark:hover:bg-blue-900/50'}
        `}
        onClick={() => setConnected(!connected)}
      >
        {connected ? 'تم الربط' : 'ربط الآن'}
      </Button>
      {connected && <div className="mt-2 text-green-600 font-medium text-sm">تم الربط بنجاح</div>}
    </div>
  );
}
