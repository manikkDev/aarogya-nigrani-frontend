import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import LanguageDropdown from "@/components/citizen/LanguageDropdown";
import {
  ArrowLeft,
  ChevronRight,
  LogIn,
  Menu,
  Shield,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Help", href: "#help" },
];

/**
 * Professional public navbar with enhanced styling and smooth interactions
 */
const Navbar = () => {
  const { user, profile, loading } = useAuth();
  const isSignedIn = !!user && !!profile;
  const defaultPath = profile?.role === "citizen" ? "/citizen" : "/dashboard";
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding = location.pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAnchorClick = (href: string) => {
    setMobileOpen(false);
    if (!isLanding) return;
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-border/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl gradient-primary opacity-20 blur-md group-hover:opacity-30 transition-opacity" />
              <div className="relative w-11 h-11 rounded-xl gradient-primary flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200">
                <Shield className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-[19px] tracking-tight text-foreground leading-none">
                Aarogya Nigrani
              </span>
              <span className="text-[11px] font-medium text-muted-foreground leading-none mt-1">Solapur Municipal Corporation</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          {isLanding && (
            <div className="hidden lg:flex items-center gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleAnchorClick(link.href)}
                  className="relative px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-all rounded-lg hover:bg-muted/60 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-3/4 transition-all duration-300 rounded-full" />
                </button>
              ))}
            </div>
          )}

          {/* Back Button for Non-Landing Pages */}
          {!isLanding && (
            <button
              onClick={() => navigate(-1)}
              className="hidden md:flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-all rounded-lg hover:bg-muted/60"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Language Dropdown */}
            <div className="hidden sm:block">
              <LanguageDropdown />
            </div>

            {/* Auth Button */}
            {loading ? (
              <div className="w-10 h-10 rounded-xl bg-muted animate-pulse" />
            ) : isSignedIn ? (
              <Link to={defaultPath}>
                <Button 
                  size="default" 
                  className="gap-2 gradient-primary text-white hover:opacity-90 transition-all shadow-md hover:shadow-lg h-11 px-5 font-semibold"
                >
                  <span>Dashboard</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <Link to="/login">
                <Button 
                  size="default" 
                  className="gap-2 gradient-primary text-white hover:opacity-90 transition-all shadow-md hover:shadow-lg h-11 px-5 font-semibold"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            {isLanding && (
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2.5 rounded-xl text-foreground hover:bg-muted/60 transition-colors border border-border/40"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isLanding && mobileOpen && (
          <div className="lg:hidden pb-5 pt-2 border-t border-border/40 animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleAnchorClick(link.href)}
                  className="text-left px-4 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-xl transition-all"
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-2 px-4">
                <LanguageDropdown />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
