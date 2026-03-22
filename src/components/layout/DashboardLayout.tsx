import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import LanguageDropdown from "@/components/citizen/LanguageDropdown";
import { AnimatePresence, motion } from "framer-motion";
import {
  Baby,
  Bell,
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  FileText,
  Heart,
  Hospital,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Package,
  Shield,
  Syringe,
  UserCheck,
  UserCircle,
  Users,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

/* ------------------------------------------------------------------ */
/*  Navigation configuration                                           */
/* ------------------------------------------------------------------ */
interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
  roles: Array<"admin" | "staff" | "citizen">;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: "Overview",
    items: [
      { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "staff"] },
      { path: "/citizen", label: "Citizen Portal", icon: MapPin, roles: ["admin", "staff", "citizen"] },
    ],
  },
  {
    title: "Health Programs",
    items: [
      { path: "/maternal-health", label: "Maternal Health", icon: Heart, roles: ["admin"] },
      { path: "/child-health", label: "Child Health", icon: Baby, roles: ["admin"] },
      { path: "/adolescent-health", label: "Adolescent Health", icon: BookOpen, roles: ["admin"] },
      { path: "/immunization", label: "Immunization", icon: Syringe, roles: ["admin"] },
      { path: "/elderly-health", label: "Elderly & NCDs", icon: UserCheck, roles: ["admin"] },
    ],
  },
  {
    title: "Monitoring",
    items: [
      { path: "/alerts", label: "Alerts", icon: Bell, roles: ["admin", "staff", "citizen"] },
      { path: "/facilities", label: "Facilities", icon: Hospital, roles: ["admin", "staff", "citizen"] },
      { path: "/schemes", label: "Schemes", icon: FileText, roles: ["admin"] },
      { path: "/resources", label: "Resources", icon: Package, roles: ["admin"] },
    ],
  },
  {
    title: "Citizen Services",
    items: [
      { path: "/citizen/vaccination", label: "Vaccination Schedule", icon: Syringe, roles: ["citizen"] },
      { path: "/citizen/schemes", label: "Scheme Eligibility", icon: FileText, roles: ["citizen"] },
      { path: "/citizen/health-info", label: "Disease Prevention", icon: Shield, roles: ["citizen"] },
      { path: "/citizen/my-health", label: "My Family Health", icon: Heart, roles: ["citizen"] },
    ],
  },
  {
    title: "Analytics",
    items: [
      { path: "/ml-analytics", label: "ML Analytics", icon: Brain, roles: ["admin", "staff"] },
      { path: "/asha", label: "ASHA Dashboard", icon: Users, roles: ["staff"] },
      { path: "/complaints", label: "Complaints", icon: MessageSquare, roles: ["admin"] },
    ],
  },
  {
    title: "Account",
    items: [
      { path: "/profile", label: "My Profile", icon: UserCircle, roles: ["admin", "staff", "citizen"] },
    ],
  },
];

const roleColors: Record<string, string> = {
  admin: "bg-amber-400/15 text-amber-300 border-amber-400/25",
  staff: "bg-emerald-400/15 text-emerald-300 border-emerald-400/25",
  citizen: "bg-sky-400/15 text-sky-300 border-sky-400/25",
};

const roleLabels: Record<string, string> = {
  admin: "SMC Admin",
  staff: "Hospital Staff",
  citizen: "Citizen",
};

/* ------------------------------------------------------------------ */
/*  DashboardLayout                                                     */
/* ------------------------------------------------------------------ */
const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const { profile, logout } = useAuth();
  const role = profile?.role || "citizen";
  const avatarInitial = profile?.displayName?.charAt(0) || profile?.email?.charAt(0) || "U";

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Filter sections & items for current role
  const visibleSections = NAV_SECTIONS
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => item.roles.includes(role as any)),
    }))
    .filter((section) => section.items.length > 0);

  const sidebarWidth = collapsed ? "w-[68px]" : "w-[260px]";

  /* ── Sidebar content (shared between desktop & mobile) ── */
  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full">
      {/* ── Logo ── */}
      <div className={`flex items-center gap-3 px-4 h-16 border-b border-white/[0.08] shrink-0 ${collapsed && !isMobile ? "justify-center" : ""}`}>
        <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
          <Shield className="w-5 h-5 text-white" />
        </div>
        {(!collapsed || isMobile) && (
          <div className="flex flex-col min-w-0">
            <span className="font-display font-bold text-[15px] text-white leading-none truncate">
              Aarogya Nigrani
            </span>
            <span className="text-[11px] text-white/50 leading-none mt-1">
              Solapur Health
            </span>
          </div>
        )}
        {isMobile && (
          <button
            onClick={() => setMobileOpen(false)}
            className="ml-auto p-1.5 rounded-lg hover:bg-white/10 transition text-white/60"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* ── Nav sections ── */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-thin">
        {visibleSections.map((section) => (
          <div key={section.title}>
            {(!collapsed || isMobile) && (
              <p className="px-3 mb-2 text-[10px] uppercase tracking-[0.15em] font-semibold text-white/40">
                {section.title}
              </p>
            )}
            {collapsed && !isMobile && <div className="mb-1.5" />}
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => isMobile && setMobileOpen(false)}
                    title={collapsed && !isMobile ? item.label : undefined}
                    className={`
                      group relative flex items-center gap-3 rounded-lg transition-all duration-150
                      ${collapsed && !isMobile ? "justify-center px-2 py-2.5" : "px-3 py-2"}
                      ${isActive
                        ? "bg-white/[0.12] text-white"
                        : "text-white/60 hover:text-white hover:bg-white/[0.06]"
                      }
                    `}
                  >
                    <item.icon className={`w-[18px] h-[18px] shrink-0 ${isActive ? "text-sidebar-primary" : ""}`} />
                    {(!collapsed || isMobile) && (
                      <span className="text-[13px] font-medium truncate">{item.label}</span>
                    )}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-sidebar-primary" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* ── Language selector (admin/staff only) ── */}
      {(role === "admin" || role === "staff") && (
        <div className="px-3 pb-3 shrink-0">
          <LanguageDropdown />
        </div>
      )}

      {/* ── User profile ── */}
      <div className="border-t border-white/[0.08] p-3 shrink-0">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className={`
                w-full flex items-center gap-2.5 rounded-lg p-2 transition-colors duration-150
                hover:bg-white/[0.06] text-white
                ${collapsed && !isMobile ? "justify-center" : ""}
              `}
            >
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback className="bg-sidebar-primary text-white text-xs font-semibold">
                  {avatarInitial.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {(!collapsed || isMobile) && (
                <div className="flex flex-col items-start leading-none min-w-0 flex-1">
                  <span className="text-xs font-medium truncate w-full text-left text-white/90">
                    {profile?.displayName || profile?.email?.split("@")[0]}
                  </span>
                  <span className={`text-[10px] mt-1 px-1.5 py-0.5 rounded-full border ${roleColors[role]}`}>
                    {roleLabels[role] || role}
                  </span>
                </div>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side={collapsed && !isMobile ? "right" : "top"} align="start" className="w-56">
            <div className="flex items-center gap-2 p-2">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                  {avatarInitial.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col space-y-0.5 leading-none min-w-0">
                {profile?.displayName && (
                  <p className="font-medium text-sm truncate">{profile.displayName}</p>
                )}
                <p className="text-xs text-muted-foreground truncate">{profile?.email}</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link to="/profile">
                <UserCircle className="mr-2 h-4 w-4" />
                My Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer text-destructive focus:text-destructive"
              onClick={logout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* ── Desktop sidebar ── */}
      <aside
        className={`
          hidden lg:flex flex-col shrink-0 relative
          bg-sidebar border-r border-sidebar-border
          transition-all duration-300 ease-in-out
          ${sidebarWidth}
        `}
      >
        {renderSidebarContent(false)}

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-[72px] -right-3 z-20 hidden lg:flex w-6 h-6 rounded-full bg-card border border-border items-center justify-center text-muted-foreground hover:text-foreground hover:bg-card transition-colors shadow-md"
        >
          {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>
      </aside>

      {/* ── Mobile sidebar overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-sidebar border-r border-sidebar-border z-50 lg:hidden"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Main content area ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <header className="lg:hidden flex items-center gap-3 px-4 h-14 border-b border-border bg-card shrink-0">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 -ml-2 rounded-lg hover:bg-muted transition text-muted-foreground"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-sm">Aarogya Nigrani</span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            {(role === "admin" || role === "staff") && <LanguageDropdown />}
            <span className="text-[10px] px-2 py-0.5 rounded-full border bg-primary/10 text-primary border-primary/20 font-medium">
              {roleLabels[role] || role}
            </span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-background">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
