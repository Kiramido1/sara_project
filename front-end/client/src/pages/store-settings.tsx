import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, Store, Bell, Shield, Globe, Save, CreditCard, Edit } from "lucide-react";
import { AccountLinking } from "@/components/ui/account-linking";
import { useNavigate } from "react-router-dom";

export default function StoreSettings() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    storeName: "متجر الإلكترونيات الحديثة",
    storeEmail: "store@example.com",
    storePhone: "+966501234567",
    storeAddress: "الرياض، المملكة العربية السعودية",
    enableNotifications: true,
    enableAutoReply: true,
    responseTime: "5",
    workingHours: "9-18"
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // Handle save logic here
    console.log("Store settings saved:", settings);
  };

  const handleChangePlan = () => {
    // Navigate to plan selection page
    navigate("/select-plan");
  };

  const handleEditStoreInfo = () => {
    // Navigate to store info form for editing
    navigate("/store-info-form");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Settings className="w-8 h-8 text-gray-600" />
          {language === "ar" ? "إعدادات المتجر" : "Store Settings"}
        </h1>
        <div className="flex gap-3">
          <Button 
            onClick={handleEditStoreInfo} 
            className="glass-card border-0 bg-green-600/20 hover:bg-green-600/30 text-green-900 dark:bg-green-900/50 dark:hover:bg-green-900/70 dark:text-white backdrop-blur-md shadow border border-green-300/30 dark:border-green-900/30 transition-all"
          >
            <Edit className="w-4 h-4 mr-2" />
            {language === "ar" ? "تعديل بيانات المتجر" : "Edit Store Info"}
          </Button>
          <Button 
            onClick={handleChangePlan} 
            className="glass-card border-0 bg-purple-600/20 hover:bg-purple-600/30 text-purple-900 dark:bg-purple-900/50 dark:hover:bg-purple-900/70 dark:text-white backdrop-blur-md shadow border border-purple-300/30 dark:border-purple-900/30 transition-all"
          >
            <CreditCard className="w-4 h-4 mr-2" />
            {language === "ar" ? "تغيير الخطة" : "Change Plan"}
          </Button>
          <Button onClick={handleSave} className="glass-card border-0 bg-blue-600/20 hover:bg-blue-600/30 text-blue-900 dark:bg-blue-900/50 dark:hover:bg-blue-900/70 dark:text-white backdrop-blur-md shadow border border-blue-300/30 dark:border-blue-900/30 transition-all">
            <Save className="w-4 h-4 mr-2" />
            {language === "ar" ? "حفظ الإعدادات" : "Save Settings"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 glass-card border-0 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="general">
            {language === "ar" ? "عام" : "General"}
          </TabsTrigger>
          <TabsTrigger value="account-linking">
            {language === "ar" ? "ربط الحسابات" : "Account Linking"}
          </TabsTrigger>
          <TabsTrigger value="notifications">
            {language === "ar" ? "الإشعارات" : "Notifications"}
          </TabsTrigger>
          <TabsTrigger value="automation">
            {language === "ar" ? "الأتمتة" : "Automation"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card className="glass-card border-0 bg-white/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5" />
                {language === "ar" ? "معلومات المتجر" : "Store Information"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="storeName">
                  {language === "ar" ? "اسم المتجر" : "Store Name"}
                </Label>
                <Input
                  id="storeName"
                  value={settings.storeName}
                  onChange={(e) => handleSettingChange("storeName", e.target.value)}
                  className="glass-card border-0 bg-white/20 backdrop-blur-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="storeEmail">
                  {language === "ar" ? "البريد الإلكتروني" : "Email"}
                </Label>
                <Input
                  id="storeEmail"
                  type="email"
                  value={settings.storeEmail}
                  onChange={(e) => handleSettingChange("storeEmail", e.target.value)}
                  className="glass-card border-0 bg-white/20 backdrop-blur-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="storePhone">
                  {language === "ar" ? "رقم الهاتف" : "Phone Number"}
                </Label>
                <Input
                  id="storePhone"
                  type="tel"
                  value={settings.storePhone}
                  onChange={(e) => handleSettingChange("storePhone", e.target.value)}
                  className="glass-card border-0 bg-white/20 backdrop-blur-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="storeAddress">
                  {language === "ar" ? "العنوان" : "Address"}
                </Label>
                <Input
                  id="storeAddress"
                  value={settings.storeAddress}
                  onChange={(e) => handleSettingChange("storeAddress", e.target.value)}
                  className="glass-card border-0 bg-white/20 backdrop-blur-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="workingHours">
                  {language === "ar" ? "ساعات العمل" : "Working Hours"}
                </Label>
                <Input
                  id="workingHours"
                  value={settings.workingHours}
                  onChange={(e) => handleSettingChange("workingHours", e.target.value)}
                  placeholder={language === "ar" ? "مثال: 9-18" : "Example: 9-18"}
                  className="glass-card border-0 bg-white/20 backdrop-blur-xl"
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
                {language === "ar" ? "ربط الحسابات" : "Account Linking"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AccountLinking />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="glass-card border-0 bg-white/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                {language === "ar" ? "إعدادات الإشعارات" : "Notification Settings"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>
                  {language === "ar" ? "تفعيل الإشعارات" : "Enable Notifications"}
                </Label>
                <Switch
                  checked={settings.enableNotifications}
                  onCheckedChange={(checked) => handleSettingChange("enableNotifications", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>
                  {language === "ar" ? "إشعارات الرسائل الجديدة" : "New Message Notifications"}
                </Label>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <Label>
                  {language === "ar" ? "إشعارات التعليقات" : "Comment Notifications"}
                </Label>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <Label>
                  {language === "ar" ? "إشعارات البريد الإلكتروني" : "Email Notifications"}
                </Label>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="automation">
          <Card className="glass-card border-0 bg-white/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                {language === "ar" ? "إعدادات الأتمتة" : "Automation Settings"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>
                  {language === "ar" ? "الرد التلقائي" : "Auto Reply"}
                </Label>
                <Switch
                  checked={settings.enableAutoReply}
                  onCheckedChange={(checked) => handleSettingChange("enableAutoReply", checked)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="responseTime">
                  {language === "ar" ? "وقت الاستجابة (بالدقائق)" : "Response Time (minutes)"}
                </Label>
                <Input
                  id="responseTime"
                  type="number"
                  value={settings.responseTime}
                  onChange={(e) => handleSettingChange("responseTime", e.target.value)}
                  className="glass-card border-0 bg-white/20 backdrop-blur-xl"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>
                  {language === "ar" ? "الرد خارج ساعات العمل" : "Reply Outside Working Hours"}
                </Label>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <Label>
                  {language === "ar" ? "إعادة توجيه الرسائل العاجلة" : "Forward Urgent Messages"}
                </Label>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
} 