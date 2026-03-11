import AppLayout from "@/components/layout/AppLayout";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/AuthProvider";
import { useAuth } from "@/hooks/useAuth";
import type { User as HealthUser } from "@/types/health";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import AlertsPage from "./pages/AlertsPage";
import CitizenPortal from "./pages/CitizenPortal";
import ComplaintsPage from "./pages/ComplaintsPage";
import FacilitiesPage from "./pages/FacilitiesPage";
import Index from "./pages/Index";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";
import WardDetail from "./pages/WardDetail";

const queryClient = new QueryClient();

const RequireAuth = ({
  allowRoles,
  children,
}: {
  allowRoles?: HealthUser["role"][];
  children: ReactNode;
}) => {
  const { user, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (!user || !profile) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (allowRoles && !allowRoles.includes(profile.role)) {
    const fallback = profile.role === "citizen" ? "/citizen" : "/dashboard";
    return <Navigate to={fallback} replace />;
  }

  return children;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route
                path="/dashboard"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <AdminDashboard />
                  </RequireAuth>
                }
              />
              <Route
                path="/subdistrict/:id"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <WardDetail />
                  </RequireAuth>
                }
              />
              <Route
                path="/ward/:wardId"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <WardDetail />
                  </RequireAuth>
                }
              />
              <Route
                path="/citizen"
                element={
                  <RequireAuth allowRoles={["citizen", "admin", "staff"]}>
                    <CitizenPortal />
                  </RequireAuth>
                }
              />
              <Route
                path="/alerts"
                element={
                  <RequireAuth allowRoles={["citizen", "admin", "staff"]}>
                    <AlertsPage />
                  </RequireAuth>
                }
              />
              <Route
                path="/facilities"
                element={
                  <RequireAuth allowRoles={["citizen", "admin", "staff"]}>
                    <FacilitiesPage />
                  </RequireAuth>
                }
              />
              <Route
                path="/complaints"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <ComplaintsPage />
                  </RequireAuth>
                }
              />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
