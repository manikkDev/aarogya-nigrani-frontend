import { Heart, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-sm text-foreground">SAMVED</span>
              <span className="text-muted-foreground text-xs ml-1.5">Aarogya Nigrani</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
            Smart public health management system for Solapur Municipal Corporation — disease surveillance,
            facility tracking, and citizen engagement.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">Quick Access</p>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { to: "/dashboard", label: "Dashboard" },
              { to: "/citizen", label: "Citizen Portal" },
              { to: "/alerts", label: "Health Alerts" },
              { to: "/facilities", label: "Facilities" },
              { to: "/schemes", label: "Gov. Schemes" },
              { to: "/ml-analytics", label: "ML Analytics" },
            ].map(link => (
              <Link key={link.to} to={link.to} className="text-xs text-muted-foreground hover:text-primary transition-colors py-0.5">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Tech & Credits */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">Built With</p>
          <div className="flex flex-wrap gap-1.5">
            {["React", "TypeScript", "Tailwind", "Recharts", "Google Maps", "Supabase", "Framer Motion"].map(tech => (
              <span key={tech} className="text-[10px] px-2 py-1 rounded-full bg-muted text-muted-foreground border border-border/50">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[11px] text-muted-foreground">
          © 2026 Solapur Municipal Corporation • SAMVED Hackathon
        </p>
        <p className="text-[11px] text-muted-foreground flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-destructive fill-destructive" /> for public health
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
