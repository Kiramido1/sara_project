import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { LanguageProvider } from "@/hooks/use-language";
import { Toaster } from "@/components/ui/toaster";
import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/topbar";
import { FloatingShapes } from "@/components/background/floating-shapes";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { GooeyCursor } from "./components/ui/gooey-cursor";

// Pages
import Dashboard from "@/pages/dashboard";
import Messages from "@/pages/messages";
import AiReplies from "@/pages/ai-replies";
import Analytics from "@/pages/analytics";
import Stores from "@/pages/stores";
import Subscriptions from "@/pages/subscriptions";
import Tickets from "@/pages/tickets";
import Admins from "@/pages/admins";
import KnowledgeBase from "@/pages/knowledge-base";
import Notifications from "@/pages/notifications";
import SystemSettings from "@/pages/system-settings";
import Feedback from "@/pages/feedback";
import NotFound from "@/pages/not-found";
import Auth from "@/pages/auth";
import StoreDashboard from "@/pages/store-dashboard";
import InvitesOffers from "@/pages/invites-offers";
import Tutorials from "@/pages/tutorials";
import AIChatAgent from "@/pages/ai-agent";
import StoreAnalyticsDashboard from "@/pages/store-analytics";
import StoreKnowledgeBase from "@/pages/store-knowledge";
import StoreTickets from "@/pages/store-tickets";
import StoreNotifications from "@/pages/store-notifications";
import StoreAITraining from "@/pages/store-ai-training";
import StoreProducts from "@/pages/store-products";
import StoreConversations from "@/pages/store-conversations";
import StoreCustomers from "@/pages/store-customers";
import StoreSettings from "@/pages/store-settings";
import Landing from "@/pages/landing";
import SelectPlan from "@/pages/select-plan";
import StoreInfoForm from "@/pages/store-info-form";

import { queryClient } from "@/lib/queryClient";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Check if user was previously authenticated
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  const [userRole, setUserRole] = useState<string | null>(() => localStorage.getItem('userRole'));

  // Add useNavigate hook
  let navigate: ReturnType<typeof useNavigate> | null = null;
  try {
    // Only call useNavigate inside Router context
    navigate = useNavigate();
  } catch {}

  const location = typeof window !== 'undefined' ? window.location : { pathname: '/' };
  useEffect(() => {
    if (isAuthenticated && userRole === 'store_owner') {
      if (location.pathname !== '/store-dashboard') {
        window.location.href = '/store-dashboard';
      }
    }
  }, [isAuthenticated, userRole, location.pathname]);

  useEffect(() => {
    // Simulate initial loading
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const handleAuth = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
    setUserRole(localStorage.getItem('userRole'));
    // Redirect to dashboard after login
    const role = localStorage.getItem('userRole');
    if (role === 'admin') {
      if (navigate) {
        navigate('/');
      } else {
        window.location.href = '/';
      }
    } else if (role === 'store_owner') {
      if (navigate) {
        navigate('/store-dashboard');
      } else {
        window.location.href = '/store-dashboard';
      }
    } else {
      if (navigate) {
        navigate('/');
      } else {
        window.location.href = '/';
      }
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    window.location.href = '/'; // Redirect to root so landing page always shows
  };

  // Check if user is on auth page
  const isAuthPage = window.location.pathname === '/auth';

  return (
    <>
      <GooeyCursor />
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="modern" storageKey="vite-ui-theme">
          <LanguageProvider>
            <LoadingScreen isLoading={isLoading} onComplete={handleLoadingComplete} />

            {!isLoading && (
              <Router>
                {!isAuthenticated ? (
                  <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/auth" element={<Auth onAuth={handleAuth} />} />
                    <Route path="/select-plan" element={<SelectPlan />} />
                    <Route path="/store-info-form" element={<StoreInfoForm />} />
                    <Route path="*" element={<Landing />} />
                  </Routes>
                ) : (
                  <div className="min-h-screen text-foreground relative overflow-hidden">
                    <FloatingShapes />
                    <div className="flex h-screen relative z-10">
                      <Sidebar userRole={userRole} />
                      <div className="flex-1 flex flex-col overflow-hidden">
                        <TopBar onLogout={handleLogout} />
                        <main className="flex-1 overflow-auto p-6 space-y-6">
                          <Routes>
                            {userRole === 'admin' && (
                              <>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/messages" element={<Messages />} />
                                <Route path="/ai-replies" element={<AiReplies />} />
                                <Route path="/analytics" element={<Analytics />} />
                                <Route path="/stores" element={<Stores />} />
                                <Route path="/stores/:id/dashboard" element={<StoreDashboard />} />
                                <Route path="/subscriptions" element={<Subscriptions />} />
                                <Route path="/tickets" element={<Tickets />} />
                                <Route path="/admins" element={<Admins />} />
                                <Route path="/knowledge-base" element={<KnowledgeBase />} />
                                <Route path="/notifications" element={<Notifications />} />
                                <Route path="/system-settings" element={<SystemSettings />} />
                                <Route path="/feedback" element={<Feedback />} />
                                <Route path="/invites-offers" element={<InvitesOffers />} />
                                <Route path="/tutorials" element={<Tutorials />} />
                              </>
                            )}
                            {userRole === 'store_owner' && (
                              <>
                                <Route path="/store-dashboard" element={<StoreDashboard />} />
                                <Route path="/store-settings" element={<StoreSettings />} />
                                <Route path="/select-plan" element={<SelectPlan />} />
                                <Route path="/store-info-form" element={<StoreInfoForm />} />
                                <Route path="/ai-agent" element={<AIChatAgent />} />
                                <Route path="/store-analytics" element={<StoreAnalyticsDashboard />} />
                                <Route path="/store-knowledge" element={<StoreKnowledgeBase />} />
                                <Route path="/store-tickets" element={<StoreTickets />} />
                                <Route path="/store-notifications" element={<StoreNotifications />} />
                                <Route path="/store-ai-training" element={<StoreAITraining />} />
                                <Route path="/store-products" element={<StoreProducts />} />
                                <Route path="/store-conversations" element={<StoreConversations />} />
                                <Route path="/store-customers" element={<StoreCustomers />} />
                              </>
                            )}
                            <Route path="*" element={<NotFound />} />
                          </Routes>
                        </main>
                      </div>
                    </div>
                  </div>
                )}
                <Toaster />
              </Router>
            )}
          </LanguageProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;