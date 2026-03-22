import AppLayout from "@/components/layout/AppLayout";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/hooks/AuthProvider";
import { useAuth } from "@/hooks/useAuth";
import type { User as HealthUser } from "@/types/health";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import AdolescentHealth from "./pages/AdolescentHealth";
import AdminDashboard from "./pages/AdminDashboard";
import AlertsPage from "./pages/AlertsPage";
import ASHADashboard from "./pages/ASHADashboard";
import ChildHealth from "./pages/ChildHealth";
import CitizenPortal from "./pages/CitizenPortal";
import HealthInfo from "./pages/citizen/HealthInfo";
import MyHealth from "./pages/citizen/MyHealth";
import SchemeEligibility from "./pages/citizen/SchemeEligibility";
import VaccinationSchedule from "./pages/citizen/VaccinationSchedule";
import ComplaintsPage from "./pages/ComplaintsPage";
import ElderlyHealth from "./pages/ElderlyHealth";
import FacilitiesPage from "./pages/FacilitiesPage";
import ImmunizationTracking from "./pages/ImmunizationTracking";
import Index from "./pages/Index";
import LoginPage from "./pages/LoginPage";
import MaternalHealth from "./pages/MaternalHealth";
import MLAnalytics from "./pages/MLAnalytics";
import NotFound from "./pages/NotFound";
import ProfilePage from "./pages/ProfilePage";
import ResourceAllocation from "./pages/ResourceAllocation";
import SchemeMonitoring from "./pages/SchemeMonitoring";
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
      <LanguageProvider>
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
                path="/citizen/vaccination"
                element={
                  <RequireAuth allowRoles={["citizen", "admin", "staff"]}>
                    <VaccinationSchedule />
                  </RequireAuth>
                }
              />
              <Route
                path="/citizen/schemes"
                element={
                  <RequireAuth allowRoles={["citizen", "admin", "staff"]}>
                    <SchemeEligibility />
                  </RequireAuth>
                }
              />
              <Route
                path="/citizen/health-info"
                element={
                  <RequireAuth allowRoles={["citizen", "admin", "staff"]}>
                    <HealthInfo />
                  </RequireAuth>
                }
              />
              <Route
                path="/citizen/my-health"
                element={
                  <RequireAuth allowRoles={["citizen", "admin", "staff"]}>
                    <MyHealth />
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
                path="/ml-analytics"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <MLAnalytics />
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
              <Route
                path="/maternal-health"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <MaternalHealth />
                  </RequireAuth>
                }
              />
              <Route
                path="/adolescent-health"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <AdolescentHealth />
                  </RequireAuth>
                }
              />
              <Route
                path="/elderly-health"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <ElderlyHealth />
                  </RequireAuth>
                }
              />
              <Route
                path="/child-health"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <ChildHealth />
                  </RequireAuth>
                }
              />
              <Route
                path="/immunization"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <ImmunizationTracking />
                  </RequireAuth>
                }
              />
              <Route
                path="/schemes"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <SchemeMonitoring />
                  </RequireAuth>
                }
              />
              <Route
                path="/resources"
                element={
                  <RequireAuth allowRoles={["admin", "staff"]}>
                    <ResourceAllocation />
                  </RequireAuth>
                }
              />
              <Route
                path="/asha"
                element={
                  <RequireAuth allowRoles={["staff"]}>
                    <ASHADashboard />
                  </RequireAuth>
                }
              />
              <Route
                path="/profile"
                element={
                  <RequireAuth allowRoles={["citizen", "admin", "staff"]}>
                    <ProfilePage />
                  </RequireAuth>
                }
              />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </TooltipProvider>
      </LanguageProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
