
import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, CreditCard, Calendar, Store, DollarSign } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

export default function Subscriptions() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 1,
      storeName: "متجر الإلكترونيات الحديثة",
      planType: "premium",
      status: "active",
      startDate: "2024-01-15",
      endDate: "2024-12-31",
      amount: 299.99
    },
    {
      id: 2,
      storeName: "أزياء العصر",
      planType: "basic",
      status: "active",
      startDate: "2024-02-10",
      endDate: "2024-11-30",
      amount: 99.99
    },
    {
      id: 3,
      storeName: "مطعم الأصالة",
      planType: "enterprise",
      status: "expired",
      startDate: "2024-01-20",
      endDate: "2024-10-15",
      amount: 599.99
    }
  ]);
  const [editSub, setEditSub] = useState<any | null>(null);
  const [viewSub, setViewSub] = useState<any | null>(null);
  const [editForm, setEditForm] = useState<any | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newSub, setNewSub] = useState({
    storeName: "",
    planType: "basic",
    amount: 0,
    startDate: "",
    endDate: "",
    status: "active"
  });

  const filteredSubscriptions = subscriptions.filter(sub => {
    const matchesSearch = sub.storeName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || sub.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "bg-green-100 text-green-800",
      expired: "bg-red-100 text-red-800",
      cancelled: "bg-gray-100 text-gray-800"
    };
    
    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {t(status)}
      </Badge>
    );
  };

  const getPlanBadge = (plan: string) => {
    const variants: Record<string, string> = {
      basic: "bg-gray-100/30 text-gray-700 dark:text-gray-200 border-gray-200/60 backdrop-blur-sm",
      premium: "bg-yellow-100/30 text-yellow-700 border-yellow-200/60 backdrop-blur-sm",
      enterprise: "bg-purple-100/30 text-purple-700 border-purple-200/60 backdrop-blur-sm"
    };
    return (
      <Badge variant="outline" className={`capitalize ${variants[plan] || ""} glass-card border ${getPlanGlow(plan)}`}>
        {plan}
      </Badge>
    );
  };

  const getPlanGlow = (plan: string) => {
    if (plan === "basic") {
      return "drop-shadow-[0_0_6px_rgba(124,58,237,0.32)] group-hover:drop-shadow-[0_0_12px_rgba(124,58,237,0.55)] dark:drop-shadow-[0_0_6px_rgba(59,130,246,0.45)] dark:group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.7)]";
    }
    return "";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <CreditCard className="w-8 h-8 text-purple-600" />
          {t("subscriptions")}
        </h1>
        <Button
          className="glass-card border-0 bg-purple-600/80 hover:bg-purple-700/90 text-purple-900 dark:text-white shadow-lg backdrop-blur-md relative group"
          onClick={() => setAddOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          <span className="font-bold text-purple-900 dark:text-white drop-shadow-[0_0_6px_rgba(124,58,237,0.32)] group-hover:drop-shadow-[0_0_12px_rgba(124,58,237,0.55)] dark:drop-shadow-[0_0_6px_rgba(59,130,246,0.45)] dark:group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.7)] transition-all duration-300">
            {t("add")} {t("subscriptions")}
          </span>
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
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px] glass-card border-0 bg-white/60">
            <SelectValue placeholder={t("all_status")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("all_status")}</SelectItem>
            <SelectItem value="active">{t("active")}</SelectItem>
            <SelectItem value="expired">منتهية</SelectItem>
            <SelectItem value="cancelled">ملغية</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Subscriptions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSubscriptions.map((subscription) => (
          <Card key={subscription.id} className="glass-card border-0 bg-white/60 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Store className="w-5 h-5 text-blue-600" />
                  {subscription.storeName}
                </CardTitle>
                {getStatusBadge(subscription.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">نوع الخطة</div>
                  {getPlanBadge(subscription.planType)}
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">المبلغ</div>
                  <div className="flex items-center gap-1 font-bold text-green-600">
                    <DollarSign className="w-4 h-4" />
                    {subscription.amount}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">تاريخ البداية:</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {subscription.startDate}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">تاريخ الانتهاء:</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {subscription.endDate}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => {
                  setEditSub(subscription);
                  setEditForm({ ...subscription });
                }}>
                  {t("edit")}
                </Button>
                <Button size="sm" variant="outline" className="flex-1" onClick={() => setViewSub(subscription)}>
                  {t("view")}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Subscription Modal */}
      <Dialog open={!!editSub} onOpenChange={v => { if (!v) { setEditSub(null); setEditForm(null); } }}>
        <DialogContent className="glass-card bg-white/80 border-0 backdrop-blur-xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6">
          <DialogHeader>
            <DialogTitle>{t("edit") + " " + t("subscriptions")}</DialogTitle>
          </DialogHeader>
          {editForm && (
            <div className="space-y-4">
              <Input
                value={editForm.storeName}
                onChange={e => setEditForm((f: any) => ({ ...f, storeName: e.target.value }))}
                placeholder={t("store_name")}
                className="glass-card border-0 bg-white/60"
              />
              <Select value={editForm.planType} onValueChange={val => setEditForm((f: any) => ({ ...f, planType: val }))}>
                <SelectTrigger className="glass-card border-0 bg-white/60">
                  <SelectValue placeholder={t("plan_type")}/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gray-400/30 backdrop-blur-sm border border-gray-300/40 inline-block"></span> Basic
                    </span>
                  </SelectItem>
                  <SelectItem value="premium">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-yellow-300/30 backdrop-blur-sm border border-yellow-200/40 inline-block"></span> Premium
                    </span>
                  </SelectItem>
                  <SelectItem value="enterprise">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-400/30 backdrop-blur-sm border border-purple-200/40 inline-block"></span> Enterprise
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
              <Input
                type="number"
                value={editForm.amount}
                onChange={e => setEditForm((f: any) => ({ ...f, amount: e.target.value }))}
                placeholder={t("amount")}
                className="glass-card border-0 bg-white/60"
              />
              <Input
                value={editForm.startDate}
                onChange={e => setEditForm((f: any) => ({ ...f, startDate: e.target.value }))}
                placeholder={t("start_date")}
                className="glass-card border-0 bg-white/60"
              />
              <Input
                value={editForm.endDate}
                onChange={e => setEditForm((f: any) => ({ ...f, endDate: e.target.value }))}
                placeholder={t("end_date")}
                className="glass-card border-0 bg-white/60"
              />
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => {
              setSubscriptions((subs: any[]) => subs.map(sub => sub.id === editForm.id ? { ...editForm } : sub));
              setEditSub(null); setEditForm(null);
            }}>{t("save")}</Button>
            <Button variant="ghost" onClick={() => { setEditSub(null); setEditForm(null); }}>{t("cancel")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Subscription Modal */}
      <Dialog open={!!viewSub} onOpenChange={v => { if (!v) setViewSub(null); }}>
        <DialogContent className="glass-card bg-white/90 border-0 backdrop-blur-xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6">
          <DialogHeader>
            <DialogTitle>{t("subscriptions") + " " + t("view")}</DialogTitle>
          </DialogHeader>
          {viewSub && (
            <div className="space-y-3">
              <div><b>{t("store_name")}:</b> {viewSub.storeName}</div>
              <div><b>{t("plan_type")}:</b> {getPlanBadge(viewSub.planType)}</div>
              <div><b>{t("amount")}:</b> {viewSub.amount}</div>
              <div><b>{t("start_date")}:</b> {viewSub.startDate}</div>
              <div><b>{t("end_date")}:</b> {viewSub.endDate}</div>
              <div><b>{t("status")}:</b> {t(viewSub.status)}</div>
            </div>
          )}
          <DialogFooter>
            <Button variant="ghost" onClick={() => setViewSub(null)}>{t("close")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Subscription Modal */}
      <Dialog open={addOpen} onOpenChange={v => { if (!v) setAddOpen(false); }}>
        <DialogContent className="glass-card bg-white/90 border-0 backdrop-blur-xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6">
          <DialogHeader>
            <DialogTitle>{t("add")} {t("subscriptions")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              value={newSub.storeName}
              onChange={e => setNewSub(s => ({ ...s, storeName: e.target.value }))}
              placeholder={t("store_name")}
              className="glass-card border-0 bg-white/60"
            />
            <Select value={newSub.planType} onValueChange={val => setNewSub(s => ({ ...s, planType: val }))}>
              <SelectTrigger className="glass-card border-0 bg-white/60">
                <SelectValue placeholder={t("plan_type")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="basic">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gray-400/30 backdrop-blur-sm border border-gray-300/40 inline-block"></span> Basic
                  </span>
                </SelectItem>
                <SelectItem value="premium">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-yellow-300/30 backdrop-blur-sm border border-yellow-200/40 inline-block"></span> Premium
                  </span>
                </SelectItem>
                <SelectItem value="enterprise">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-400/30 backdrop-blur-sm border border-purple-200/40 inline-block"></span> Enterprise
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
            <Input
              type="number"
              value={newSub.amount}
              onChange={e => setNewSub(s => ({ ...s, amount: parseFloat(e.target.value) || 0 }))}
              placeholder={t("amount")}
              className="glass-card border-0 bg-white/60"
            />
            <Input
              value={newSub.startDate}
              onChange={e => setNewSub(s => ({ ...s, startDate: e.target.value }))}
              placeholder={t("start_date")}
              className="glass-card border-0 bg-white/60"
            />
            <Input
              value={newSub.endDate}
              onChange={e => setNewSub(s => ({ ...s, endDate: e.target.value }))}
              placeholder={t("end_date")}
              className="glass-card border-0 bg-white/60"
            />
          </div>
          <DialogFooter>
            <Button onClick={() => {
              if (newSub.storeName && newSub.amount && newSub.startDate && newSub.endDate) {
                setSubscriptions(subs => [
                  ...subs,
                  {
                    ...newSub,
                    id: subs.length ? Math.max(...subs.map(s => s.id)) + 1 : 1,
                  }
                ]);
                setAddOpen(false);
                setNewSub({ storeName: "", planType: "basic", amount: 0, startDate: "", endDate: "", status: "active" });
              }
            }}>{t("add")}</Button>
            <Button variant="ghost" onClick={() => setAddOpen(false)}>{t("cancel")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
