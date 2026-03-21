import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import {
  LogIn,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Simplified public navbar — used only on landing page and login page.
 * All dashboard navigation has moved to DashboardLayout sidebar.
 */
const Navbar = () => {
  const { user, profile, loading } = useAuth();
  const isSignedIn = !!user && !!profile;
  const defaultPath = profile?.role === "citizen" ? "/citizen" : "/dashboard";

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-[17px] tracking-tight text-foreground leading-none">
                Aarogya Nigrani
              </span>
              <span className="text-[10px] text-muted-foreground leading-none mt-0.5">Solapur Health</span>
            </div>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {loading ? (
              <div className="w-9 h-9 rounded-full bg-muted animate-pulse" />
            ) : isSignedIn ? (
              <Link to={defaultPath}>
                <Button size="sm" className="gap-1.5 gradient-primary text-white hover:opacity-90 transition-opacity">
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <Link to="/login">
                <Button size="sm" className="gap-1.5 gradient-primary text-white hover:opacity-90 transition-opacity">
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
