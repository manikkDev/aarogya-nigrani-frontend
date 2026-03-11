import { Shield } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md gradient-primary flex items-center justify-center">
            <Shield className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-semibold text-sm">SAMVED</span>
          <span className="text-muted-foreground text-xs">— Smart Public Health Management</span>
        </div>
        <p className="text-xs text-muted-foreground">
          © 2026 Solapur Municipal Corporation. Built for Hackathon.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
