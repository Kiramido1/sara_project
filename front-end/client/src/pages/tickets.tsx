
import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, Ticket, Clock, User, AlertCircle } from "lucide-react";

export default function Tickets() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  // State for tickets
  const [ticketsState, setTicketsState] = useState([
    {
      id: 1,
      title: "مشكلة في تسجيل الدخول",
      description: "لا أستطيع تسجيل الدخول إلى المتجر",
      status: "open",
      priority: "high",
      storeName: "متجر الإلكترونيات الحديثة",
      assignedTo: "أحمد محمد",
      createdAt: "2024-03-20T10:30:00"
    },
    {
      id: 2,
      title: "مشكلة في المدفوعات",
      description: "العملاء لا يستطيعون إتمام عملية الدفع",
      status: "in_progress",
      priority: "urgent",
      storeName: "أزياء العصر",
      assignedTo: "فاطمة أحمد",
      createdAt: "2024-03-19T14:15:00"
    },
    {
      id: 3,
      title: "طلب ميزة جديدة",
      description: "أحتاج إضافة تقارير تفصيلية للمبيعات",
      status: "closed",
      priority: "medium",
      storeName: "مطعم الأصالة",
      assignedTo: "محمد علي",
      createdAt: "2024-03-18T09:45:00"
    }
  ]);

  // Modal states
  const [viewTicket, setViewTicket] = useState<any>(null);
  const [editTicket, setEditTicket] = useState<any>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newTicket, setNewTicket] = useState({
    title: "",
    description: "",
    status: "open",
    priority: "low",
    storeName: "",
    assignedTo: "",
    createdAt: new Date().toISOString()
  });

  const filteredTickets = ticketsState.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.storeName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || ticket.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Handlers
  const handleView = (ticket: any) => setViewTicket(ticket);
  const handleEdit = (ticket: any) => setEditTicket(ticket);
  const handleEditSave = () => {
    setTicketsState(prev => prev.map(t => t.id === editTicket.id ? editTicket : t));
    setEditTicket(null);
  };
  const handleClose = (ticket: any) => {
    setTicketsState(prev => prev.map(t => t.id === ticket.id ? { ...t, status: "closed" } : t));
  };
  const handleAdd = () => {
    if (!newTicket.title.trim() || !newTicket.description.trim()) return;
    setTicketsState(prev => [
      ...prev,
      { ...newTicket, id: Date.now(), createdAt: new Date().toISOString() }
    ]);
    setAddModalOpen(false);
    setNewTicket({
      title: "",
      description: "",
      status: "open",
      priority: "low",
      storeName: "",
      assignedTo: "",
      createdAt: new Date().toISOString()
    });
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      open: "bg-blue-100 text-blue-800",
      in_progress: "bg-yellow-100 text-yellow-800",
      closed: "bg-green-100 text-green-800"
    };
    
    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {t(status)}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const variants = {
      low: "bg-gray-100 text-gray-800",
      medium: "bg-blue-100 text-blue-800",
      high: "bg-orange-100 text-orange-800",
      urgent: "bg-red-100 text-red-800"
    };
    
    return (
      <Badge className={variants[priority as keyof typeof variants]}>
        {priority}
      </Badge>
    );
  };

  const getPriorityIcon = (priority: string) => {
    if (priority === "urgent" || priority === "high") {
      return <AlertCircle className="w-4 h-4 text-red-500" />;
    }
    return <Clock className="w-4 h-4 text-gray-500" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Ticket className="w-8 h-8 text-orange-600" />
          {t("tickets")}
        </h1>
        <Button className="glass-card border-0 bg-white/60 backdrop-blur-sm text-blue-900 dark:text-white shadow transition-all" onClick={() => setAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          تذكرة جديدة
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t("search")}
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
            className="pl-10 glass-card border-0 bg-white/60"
          />
        </div>
        
        <div className="w-[180px] glass-card border-0 bg-white/60">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder={t("all_status")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("all_status")}</SelectItem>
              <SelectItem value="open">{t("open")}</SelectItem>
              <SelectItem value="in_progress">{t("in_progress")}</SelectItem>
              <SelectItem value="closed">{t("closed")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="w-[180px] glass-card border-0 bg-white/60">
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger>
              <SelectValue placeholder="كل الأولويات" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">كل الأولويات</SelectItem>
              <SelectItem value="low">منخفضة</SelectItem>
              <SelectItem value="medium">متوسطة</SelectItem>
              <SelectItem value="high">عالية</SelectItem>
              <SelectItem value="urgent">عاجلة</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tickets List */}
      <div className="space-y-4">
        {filteredTickets.map((ticket) => (
          <Card key={ticket.id} className="glass-card border-0 bg-white/60 backdrop-blur-sm hover:bg-white/70 transition-all">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  {getPriorityIcon(ticket.priority)}
                  {ticket.title}
                </CardTitle>
                <div className="flex gap-2">
                  {getStatusBadge(ticket.status)}
                  {getPriorityBadge(ticket.priority)}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm">{ticket.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">المتجر: </span>
                  <span className="font-medium">{ticket.storeName}</span>
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">مُعيّن إلى: </span>
                  <span className="font-medium">{ticket.assignedTo}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">تاريخ الإنشاء: </span>
                  <span className="font-medium">
                    {new Date(ticket.createdAt).toLocaleDateString('ar-SA')}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1 glass-card border-0 bg-white/60 backdrop-blur-sm text-blue-900 dark:text-white shadow transition-all" onClick={() => handleView(ticket)}>
                  {t("view")}
                </Button>
                <Button size="sm" variant="outline" className="flex-1 glass-card border-0 bg-white/60 backdrop-blur-sm text-blue-900 dark:text-white shadow transition-all" onClick={() => handleEdit(ticket)}>
                  {t("edit")}
                </Button>
                {ticket.status !== "closed" && (
                  <Button size="sm" variant="outline" className="flex-1 glass-card border-0 bg-white/60 backdrop-blur-sm text-green-700 dark:text-green-400 shadow transition-all" onClick={() => handleClose(ticket)}>
                    إغلاق
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* View Modal */}
      {viewTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="glass-card border-0 bg-white/70 dark:bg-blue-900/30 dark:text-white backdrop-blur-xl rounded-2xl p-6 w-full max-w-md shadow-xl border border-purple-300/30 dark:border-blue-900/30 transition-colors">
            <h2 className="text-xl font-bold mb-4">{viewTicket.title}</h2>
            <p className="mb-2 text-muted-foreground">{viewTicket.description}</p>
            <div className="mb-2 text-sm">
              <span className="font-medium">{t("status")}: </span>{t(viewTicket.status)}<br/>
              <span className="font-medium">{t("priority")}: </span>{t(viewTicket.priority)}<br/>
              <span className="font-medium">{t("store")}: </span>{viewTicket.storeName}<br/>
              <span className="font-medium">{t("assigned_to")}: </span>{viewTicket.assignedTo}<br/>
              <span className="font-medium">{t("created_at")}: </span>{new Date(viewTicket.createdAt).toLocaleString('ar-SA')}
            </div>
            <Button className="mt-4 w-full glass-card border-0 bg-purple-400/20 hover:bg-purple-500/30 text-purple-900 dark:bg-blue-900/50 dark:hover:bg-blue-900/70 dark:text-white backdrop-blur-md shadow border border-purple-300/30 dark:border-blue-900/30 transition-all" onClick={() => setViewTicket(null)}>{t("close")}</Button>
          </div>
        </div>
      )}
      {/* Edit Modal */}
      {editTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="glass-card border-0 bg-white/70 dark:bg-blue-900/30 dark:text-white backdrop-blur-xl rounded-2xl p-6 w-full max-w-md shadow-xl border border-purple-300/30 dark:border-blue-900/30 transition-colors">
            <h2 className="text-xl font-bold mb-4">{t("edit_ticket")}</h2>
            <Input className="mb-2" value={editTicket.title} onChange={e => setEditTicket({ ...editTicket, title: e.target.value })} />
            <Input className="mb-2" value={editTicket.description} onChange={e => setEditTicket({ ...editTicket, description: e.target.value })} />
            <Input className="mb-2" value={editTicket.storeName} onChange={e => setEditTicket({ ...editTicket, storeName: e.target.value })} />
            <Input className="mb-2" value={editTicket.assignedTo} onChange={e => setEditTicket({ ...editTicket, assignedTo: e.target.value })} />
            <Select value={editTicket.status} onValueChange={val => setEditTicket({ ...editTicket, status: val })}>
              <SelectTrigger className="mb-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">{t("open")}</SelectItem>
                <SelectItem value="in_progress">{t("in_progress")}</SelectItem>
                <SelectItem value="closed">{t("closed")}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={editTicket.priority} onValueChange={val => setEditTicket({ ...editTicket, priority: val })}>
              <SelectTrigger className="mb-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">{t("low")}</SelectItem>
                <SelectItem value="medium">{t("medium")}</SelectItem>
                <SelectItem value="high">{t("high")}</SelectItem>
                <SelectItem value="urgent">{t("urgent")}</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex gap-2 mt-4">
              <Button className="flex-1 glass-card border-0 bg-gray-200/40 hover:bg-gray-300/60 text-purple-900 dark:bg-blue-900/50 dark:hover:bg-blue-900/70 dark:text-white backdrop-blur-md shadow border border-purple-300/30 dark:border-blue-900/30 transition-all" onClick={() => setEditTicket(null)}>{t("cancel")}</Button>
              <Button className="flex-1 glass-card border-0 bg-purple-400/20 hover:bg-purple-500/30 text-purple-900 dark:bg-blue-900/50 dark:hover:bg-blue-900/70 dark:text-white backdrop-blur-md shadow border border-purple-300/30 dark:border-blue-900/30 transition-all" onClick={handleEditSave}>{t("save")}</Button>
            </div>
          </div>
        </div>
      )}
      {/* Add Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="glass-card border-0 bg-white/70 dark:bg-blue-900/30 dark:text-white backdrop-blur-xl rounded-2xl p-6 w-full max-w-md shadow-xl border border-purple-300/30 dark:border-blue-900/30 transition-colors">
            <h2 className="text-xl font-bold mb-4">{t("add_ticket")}</h2>
            <Input className="mb-2" value={newTicket.title} onChange={e => setNewTicket({ ...newTicket, title: e.target.value })} placeholder={t("title")} />
            <Input className="mb-2" value={newTicket.description} onChange={e => setNewTicket({ ...newTicket, description: e.target.value })} placeholder={t("description")} />
            <Input className="mb-2" value={newTicket.storeName} onChange={e => setNewTicket({ ...newTicket, storeName: e.target.value })} placeholder={t("store")}/>
            <Input className="mb-2" value={newTicket.assignedTo} onChange={e => setNewTicket({ ...newTicket, assignedTo: e.target.value })} placeholder={t("assigned_to")} />
            <Select value={newTicket.status} onValueChange={val => setNewTicket({ ...newTicket, status: val })}>
              <SelectTrigger className="mb-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">{t("open")}</SelectItem>
                <SelectItem value="in_progress">{t("in_progress")}</SelectItem>
                <SelectItem value="closed">{t("closed")}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={newTicket.priority} onValueChange={val => setNewTicket({ ...newTicket, priority: val })}>
              <SelectTrigger className="mb-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">{t("low")}</SelectItem>
                <SelectItem value="medium">{t("medium")}</SelectItem>
                <SelectItem value="high">{t("high")}</SelectItem>
                <SelectItem value="urgent">{t("urgent")}</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex gap-2 mt-4">
              <Button className="flex-1 glass-card border-0 bg-gray-200/40 hover:bg-gray-300/60 text-purple-900 dark:bg-blue-900/50 dark:hover:bg-blue-900/70 dark:text-white backdrop-blur-md shadow border border-purple-300/30 dark:border-blue-900/30 transition-all" onClick={() => setAddModalOpen(false)}>{t("cancel")}</Button>
              <Button className="flex-1 glass-card border-0 bg-purple-400/20 hover:bg-purple-500/30 text-purple-900 dark:bg-blue-900/50 dark:hover:bg-blue-900/70 dark:text-white backdrop-blur-md shadow border border-purple-300/30 dark:border-blue-900/30 transition-all" onClick={handleAdd}>{t("add")}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
