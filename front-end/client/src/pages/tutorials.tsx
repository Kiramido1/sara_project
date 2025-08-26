
import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, Video, Play, Clock, Users, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Tutorials() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Mock data for tutorials
  const [tutorials, setTutorials] = useState([
    {
      id: 1,
      title: "كيفية إنشاء متجر جديد",
      description: "تعلم كيفية إنشاء وإعداد متجر جديد على المنصة",
      category: "getting_started",
      duration: "5 دقائق",
      views: 1250,
      videoUrl: "https://www.youtube.com/embed/1Q8fG0TtVAY",
      thumbnail: "https://img.youtube.com/vi/1Q8fG0TtVAY/hqdefault.jpg",
      difficulty: "مبتدئ"
    },
    {
      id: 2,
      title: "إدارة المنتجات والمخزون",
      description: "دليل شامل لإدارة المنتجات وتتبع المخزون",
      category: "management",
      duration: "8 دقائق",
      views: 980,
      videoUrl: "https://www.youtube.com/embed/2Vv-BfVoq4g",
      thumbnail: "https://img.youtube.com/vi/2Vv-BfVoq4g/hqdefault.jpg",
      difficulty: "متوسط"
    },
    {
      id: 3,
      title: "استخدام الذكاء الاصطناعي للردود",
      description: "كيفية تفعيل وتخصيص الردود الذكية للعملاء",
      category: "ai_features",
      duration: "6 دقائق",
      views: 1500,
      videoUrl: "https://www.youtube.com/embed/3JZ_D3ELwOQ",
      thumbnail: "https://img.youtube.com/vi/3JZ_D3ELwOQ/hqdefault.jpg",
      difficulty: "متقدم"
    },
    {
      id: 4,
      title: "تحليل البيانات والتقارير",
      description: "فهم واستخدام لوحة التحليلات والتقارير",
      category: "analytics",
      duration: "10 دقائق",
      views: 750,
      videoUrl: "https://www.youtube.com/embed/4NRXx6U8ABQ",
      thumbnail: "https://img.youtube.com/vi/4NRXx6U8ABQ/hqdefault.jpg",
      difficulty: "متوسط"
    },
    {
      id: 5,
      title: "إعداد المدفوعات والاشتراكات",
      description: "كيفية إعداد وسائل الدفع والاشتراكات",
      category: "payments",
      duration: "7 دقائق",
      views: 1100,
      videoUrl: "https://www.youtube.com/embed/ktvTqknDobU",
      thumbnail: "https://img.youtube.com/vi/ktvTqknDobU/hqdefault.jpg",
      difficulty: "مبتدئ"
    }
  ]);

  const [videoModal, setVideoModal] = useState<{ open: boolean, videoUrl?: string }>({ open: false });
  const [editDialog, setEditDialog] = useState<{ open: boolean, tutorial?: any }>({ open: false });
  const [addDialog, setAddDialog] = useState(false);
  const [form, setForm] = useState<any>({
    title: "",
    description: "",
    category: "getting_started",
    duration: "",
    videoUrl: "",
    thumbnail: "",
    difficulty: "مبتدئ"
  });

  const handleEdit = (tutorial: any) => {
    setForm({ ...tutorial });
    setEditDialog({ open: true, tutorial });
  };
  const handleEditSave = () => {
    setTutorials(tutorials.map(t => t.id === form.id ? { ...form } : t));
    setEditDialog({ open: false });
  };
  const handleAdd = () => {
    if (!form.title.trim() || !form.description.trim()) return;
    setTutorials([
      ...tutorials,
      { ...form, id: Date.now(), views: 0 }
    ]);
    setAddDialog(false);
    setForm({
      title: "",
      description: "",
      category: "getting_started",
      duration: "",
      videoUrl: "",
      thumbnail: "",
      difficulty: "مبتدئ"
    });
  };

  const filteredTutorials = tutorials.filter(tutorial => {
    const matchesSearch = tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutorial.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || tutorial.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "مبتدئ": return "bg-green-100 text-green-800";
      case "متوسط": return "bg-yellow-100 text-yellow-800";
      case "متقدم": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Video className="w-8 h-8 text-indigo-600" />
          {t("tutorials")}
        </h1>
        <Button className="glass-card border-0 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-900 dark:bg-indigo-900/50 dark:hover:bg-indigo-900/70 dark:text-white backdrop-blur-md shadow border border-indigo-300/30 dark:border-indigo-900/30 transition-all" onClick={() => { setAddDialog(true); setForm({ title: "", description: "", category: "getting_started", duration: "", videoUrl: "", thumbnail: "", difficulty: "مبتدئ" }); }}>
          <Plus className="w-4 h-4 mr-2" />
          إضافة درس جديد
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t("search")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 glass-card border-0 bg-white/60"
          />
        </div>
        
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[200px] glass-card border-0 bg-white/60">
            <SelectValue placeholder="كل الفئات" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الفئات</SelectItem>
            <SelectItem value="getting_started">البداية</SelectItem>
            <SelectItem value="management">الإدارة</SelectItem>
            <SelectItem value="ai_features">الذكاء الاصطناعي</SelectItem>
            <SelectItem value="analytics">التحليلات</SelectItem>
            <SelectItem value="payments">المدفوعات</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tutorials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTutorials.map((tutorial) => (
          <Card key={tutorial.id} className="glass-card border-0 bg-white/60 backdrop-blur-sm hover:bg-white/70 transition-all group">
            <CardHeader className="pb-3">
              <div className="relative">
                <div className="aspect-video rounded-lg flex items-center justify-center mb-3 relative group cursor-pointer overflow-hidden" onClick={() => setVideoModal({ open: true, videoUrl: tutorial.videoUrl })}>
                  <img src={tutorial.thumbnail} alt="thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-12 h-12 text-white drop-shadow-lg" />
                  </div>
                </div>
                <Badge className={getDifficultyColor(tutorial.difficulty)} variant="outline">
                  {tutorial.difficulty}
                </Badge>
              </div>
              <CardTitle className="text-lg leading-tight">
                {tutorial.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {tutorial.description}
              </p>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{tutorial.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{tutorial.views} مشاهدة</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" className="flex-1 glass-card border-0 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-900 dark:bg-indigo-900/50 dark:hover:bg-indigo-900/70 dark:text-white backdrop-blur-md shadow border border-indigo-300/30 dark:border-indigo-900/30 transition-all" onClick={() => setVideoModal({ open: true, videoUrl: tutorial.videoUrl })}>
                  <Play className="w-4 h-4 mr-1" />
                  مشاهدة
                </Button>
                <Button size="sm" variant="outline" className="glass-card border-0 bg-gray-200/40 hover:bg-gray-300/60 text-gray-900 dark:bg-gray-900/50 dark:hover:bg-gray-900/70 dark:text-white backdrop-blur-md shadow border border-gray-300/30 dark:border-gray-900/30 transition-all" onClick={() => handleEdit(tutorial)}>
                  {t("edit")}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* Dialog عرض الفيديو */}
      <Dialog open={videoModal.open} onOpenChange={v => setVideoModal({ open: v, videoUrl: videoModal.videoUrl })}>
        <DialogContent className="border-0 max-w-2xl no-scale-on-hover">
          {videoModal.videoUrl && (
            <div className="aspect-video w-full rounded-xl overflow-hidden">
              <iframe
                src={videoModal.videoUrl}
                title="فيديو الشرح"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0 rounded-xl"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog إضافة درس جديد */}
      <Dialog open={addDialog} onOpenChange={setAddDialog}>
        <DialogContent className="border-0 max-w-2xl no-scale-on-hover">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-foreground">إضافة درس جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-foreground">العنوان</label>
              <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">الوصف</label>
              <Input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">التصنيف</label>
              <Select value={form.category} onValueChange={val => setForm({ ...form, category: val })}>
                <SelectTrigger className="glass-card border-0 bg-white/60">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="getting_started">البداية</SelectItem>
                  <SelectItem value="management">الإدارة</SelectItem>
                  <SelectItem value="ai_features">الذكاء الاصطناعي</SelectItem>
                  <SelectItem value="analytics">التحليلات</SelectItem>
                  <SelectItem value="payments">المدفوعات</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-foreground">المدة</label>
              <Input value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">رابط الفيديو</label>
              <Input value={form.videoUrl} onChange={e => setForm({ ...form, videoUrl: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">رابط الصورة المصغرة</label>
              <Input value={form.thumbnail} onChange={e => setForm({ ...form, thumbnail: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">الصعوبة</label>
              <Select value={form.difficulty} onValueChange={val => setForm({ ...form, difficulty: val })}>
                <SelectTrigger className="glass-card border-0 bg-white/60">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="مبتدئ">مبتدئ</SelectItem>
                  <SelectItem value="متوسط">متوسط</SelectItem>
                  <SelectItem value="متقدم">متقدم</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setAddDialog(false)}>إلغاء</Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleAdd}>إضافة</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog تعديل درس */}
      <Dialog open={editDialog.open} onOpenChange={v => setEditDialog({ open: v, tutorial: editDialog.tutorial })}>
        <DialogContent className="border-0 max-w-2xl no-scale-on-hover">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-foreground">تعديل الدرس</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-foreground">العنوان</label>
              <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">الوصف</label>
              <Input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">التصنيف</label>
              <Select value={form.category} onValueChange={val => setForm({ ...form, category: val })}>
                <SelectTrigger className="glass-card border-0 bg-white/60">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="getting_started">البداية</SelectItem>
                  <SelectItem value="management">الإدارة</SelectItem>
                  <SelectItem value="ai_features">الذكاء الاصطناعي</SelectItem>
                  <SelectItem value="analytics">التحليلات</SelectItem>
                  <SelectItem value="payments">المدفوعات</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-foreground">المدة</label>
              <Input value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">رابط الفيديو</label>
              <Input value={form.videoUrl} onChange={e => setForm({ ...form, videoUrl: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">رابط الصورة المصغرة</label>
              <Input value={form.thumbnail} onChange={e => setForm({ ...form, thumbnail: e.target.value })} className="glass-card border-0 bg-white/60 backdrop-blur-sm" />
            </div>
            <div>
              <label className="text-foreground">الصعوبة</label>
              <Select value={form.difficulty} onValueChange={val => setForm({ ...form, difficulty: val })}>
                <SelectTrigger className="glass-card border-0 bg-white/60">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="مبتدئ">مبتدئ</SelectItem>
                  <SelectItem value="متوسط">متوسط</SelectItem>
                  <SelectItem value="متقدم">متقدم</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditDialog({ open: false })}>إلغاء</Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleEditSave}>حفظ</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Card className="glass-card border-0 bg-white/60">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-100 rounded-full">
                <BookOpen className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{tutorials.length}</p>
                <p className="text-sm text-muted-foreground">إجمالي الدروس</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 bg-white/60">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-full">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {tutorials.reduce((sum, t) => sum + t.views, 0)}
                </p>
                <p className="text-sm text-muted-foreground">إجمالي المشاهدات</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 bg-white/60">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {tutorials.reduce((sum, t) => sum + parseInt(t.duration), 0)} دقيقة
                </p>
                <p className="text-sm text-muted-foreground">إجمالي المدة</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
