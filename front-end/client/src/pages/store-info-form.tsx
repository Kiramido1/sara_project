import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { useNavigate } from "react-router-dom";

const businessTypes = [
  { ar: "إلكترونيات", en: "Electronics" },
  { ar: "ملابس", en: "Clothing" },
  { ar: "مطاعم", en: "Restaurants" },
  { ar: "مكتبة", en: "Bookstore" },
  { ar: "تجميل", en: "Beauty" },
  { ar: "أثاث", en: "Furniture" },
  { ar: "سوبرماركت", en: "Supermarket" },
  { ar: "أخرى", en: "Other" }
];

export default function StoreInfoForm() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    businessType: "",
    description: "",
    hasDelivery: "no"
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Load existing store info if available
  React.useEffect(() => {
    const existingStoreInfo = localStorage.getItem("storeInfo");
    if (existingStoreInfo) {
      const parsedInfo = JSON.parse(existingStoreInfo);
      setForm(parsedInfo);
      setIsEditing(true);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call or save to localStorage
    await new Promise(resolve => setTimeout(resolve, 1000));
    localStorage.setItem("storeInfo", JSON.stringify(form));
    window.location.href = "/store-dashboard";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FF0080] via-[#FFD6FF] to-[#C6ACFF] dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 p-4">
      <Card className="max-w-lg w-full mx-auto glass-card border-0 shadow-xl backdrop-blur-xl bg-white/10 dark:bg-black/10">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-purple-900 dark:text-purple-200 mb-2">
            {isEditing 
              ? (language === "ar" ? "تعديل بيانات المتجر" : "Edit Store Information")
              : (language === "ar" ? "معلومات المتجر" : "Store Information")
            }
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="name">{language === "ar" ? "اسم المتجر" : "Store Name"}</Label>
              <Input id="name" name="name" value={form.name} onChange={handleChange} required className="glass-card border-0 bg-white/20 backdrop-blur-xl" />
            </div>
            <div>
              <Label htmlFor="address">{language === "ar" ? "العنوان" : "Address"}</Label>
              <Input id="address" name="address" value={form.address} onChange={handleChange} required className="glass-card border-0 bg-white/20 backdrop-blur-xl" />
            </div>
            <div>
              <Label htmlFor="phone">{language === "ar" ? "أرقام التواصل" : "Contact Numbers"}</Label>
              <Input id="phone" name="phone" value={form.phone} onChange={handleChange} required className="glass-card border-0 bg-white/20 backdrop-blur-xl" />
            </div>
            <div>
              <Label htmlFor="businessType">{language === "ar" ? "نوع النشاط" : "Business Type"}</Label>
              <select id="businessType" name="businessType" value={form.businessType} onChange={handleChange} required className="glass-card border-0 bg-white/20 backdrop-blur-xl w-full p-2 rounded">
                <option value="">{language === "ar" ? "اختر نوع النشاط" : "Select business type"}</option>
                {businessTypes.map((type, idx) => (
                  <option key={idx} value={type[language]}>{type[language]}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="description">{language === "ar" ? "وصف النشاط أو المتجر" : "Business/Store Description"}</Label>
              <textarea id="description" name="description" value={form.description} onChange={handleChange} required rows={3} className="glass-card border-0 bg-white/20 backdrop-blur-xl w-full p-2 rounded" placeholder={language === "ar" ? "مثال: متخصص في الأجهزة الإلكترونية (الموبايل)" : "e.g. Specialized in electronics (mobile)"} />
            </div>
            <div>
              <Label>{language === "ar" ? "خدمة توصيل؟" : "Delivery Service?"}</Label>
              <div className="flex gap-4 mt-1">
                <label className="flex items-center gap-2">
                  <input type="radio" name="hasDelivery" value="yes" checked={form.hasDelivery === "yes"} onChange={handleChange} />
                  {language === "ar" ? "نعم" : "Yes"}
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="hasDelivery" value="no" checked={form.hasDelivery === "no"} onChange={handleChange} />
                  {language === "ar" ? "لا" : "No"}
                </label>
              </div>
            </div>
            <Button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg transition-all duration-300">
              {isLoading ? (language === "ar" ? "جاري الحفظ..." : "Saving...") : (isEditing ? (language === "ar" ? "حفظ التعديلات" : "Save Changes") : (language === "ar" ? "حفظ ومتابعة" : "Save & Continue"))}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
} 