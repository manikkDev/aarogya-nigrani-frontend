import { Heart, Mail, MapPin, Phone, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-sm text-foreground">Aarogya Nigrani</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
            A public health management initiative by the Solapur Municipal Corporation
            under the SAMVED program.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">Quick Links</p>
          <div className="flex flex-col gap-1.5">
            {[
              { to: "/login", label: "Citizen Portal" },
              { to: "/login", label: "Health Alerts" },
              { to: "/login", label: "Find Facilities" },
              { to: "/login", label: "Government Schemes" },
            ].map(link => (
              <Link key={link.label} to={link.to} className="text-xs text-muted-foreground hover:text-primary transition-colors py-0.5">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">Contact Us</p>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-start gap-2">
              <Phone className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <span className="text-xs text-muted-foreground">1800-XXX-XXXX (Toll-free)</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <span className="text-xs text-muted-foreground">health@solapur.gov.in</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <span className="text-xs text-muted-foreground">Solapur Municipal Corporation, Maharashtra</span>
            </div>
          </div>
        </div>

        {/* Policies */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">Legal</p>
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-muted-foreground hover:text-primary transition-colors py-0.5 cursor-pointer">Privacy Policy</span>
            <span className="text-xs text-muted-foreground hover:text-primary transition-colors py-0.5 cursor-pointer">Terms of Service</span>
            <span className="text-xs text-muted-foreground hover:text-primary transition-colors py-0.5 cursor-pointer">Accessibility</span>
            <span className="text-xs text-muted-foreground hover:text-primary transition-colors py-0.5 cursor-pointer">Data Protection</span>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[11px] text-muted-foreground">
          © 2026 Solapur Municipal Corporation. All rights reserved.
        </p>
        <p className="text-[11px] text-muted-foreground flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-destructive fill-destructive" /> for public health
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
