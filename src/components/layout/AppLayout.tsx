import { useAuth } from "@/hooks/useAuth";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import DashboardLayout from "./DashboardLayout";
import Footer from "./Footer";
import Navbar from "./Navbar";

/** Routes that use the simple public layout (top navbar + footer) */
const PUBLIC_PATHS = ["/", "/login"];

const AppLayout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const { user, profile } = useAuth();

  const isPublicPath = PUBLIC_PATHS.includes(location.pathname);
  const isAuthenticated = !!user && !!profile;

  // Public pages (landing, login) always get the simple layout
  // Authenticated users on dashboard pages get the sidebar layout
  if (!isPublicPath && isAuthenticated) {
    return <DashboardLayout>{children}</DashboardLayout>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default AppLayout;
