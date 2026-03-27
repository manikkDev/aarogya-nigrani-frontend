import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";
import {
    Activity,
    Eye,
    EyeOff,
    Loader2,
    Lock,
    Mail,
    MapPin,
    Shield,
    Stethoscope,
    Users,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

const roleIcons: Record<string, React.ElementType> = {
  citizen: MapPin,
  staff: Stethoscope,
  admin: Shield,
};

const LoginPage = () => {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get("role") || "citizen";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<string>(initialRole);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleAuth = async (type: "signin" | "signup") => {
    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      if (type === "signin") {
        await signIn(email, password);
      } else {
        await signUp(email, password, role as "citizen" | "staff" | "admin");
      }
      toast.success(type === "signin" ? "Welcome back!" : "Account created!");
      navigate(role === "citizen" ? "/citizen" : "/dashboard");
    } catch (err: unknown) {
      toast.error(
        err instanceof Error ? err.message : "Authentication failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoRole: "citizen" | "staff" | "admin") => {
    const demoCredentials = {
      citizen: { email: "demo.citizen@solapur.gov.in", password: "Demo@123" },
      staff: { email: "demo.staff@solapur.gov.in", password: "Demo@123" },
      admin: { email: "demo.admin@solapur.gov.in", password: "Demo@123" },
    };

    const { email: demoEmail, password: demoPassword } = demoCredentials[demoRole];
    setLoading(true);
    
    try {
      // First try to sign in
      await signIn(demoEmail, demoPassword);
      toast.success(`Demo ${demoRole} login successful!`);
      navigate(demoRole === "citizen" ? "/citizen" : "/dashboard");
    } catch (err: unknown) {
      // If sign in fails, try to create the demo account
      try {
        await signUp(demoEmail, demoPassword, demoRole);
        toast.success(`Demo ${demoRole} account created and logged in!`);
        navigate(demoRole === "citizen" ? "/citizen" : "/dashboard");
      } catch (signUpErr: unknown) {
        toast.error(
          "Demo login failed. Please try manual login or contact support."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const RoleIcon = roleIcons[role] || Users;

  return (
    <div className="min-h-screen flex bg-background">
      {/* ── LEFT PANEL (Desktop) ── */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 items-center justify-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[120px]" />
          <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-info/15 blur-[140px]" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative text-center text-white max-w-md px-8"
        >
          <div className="w-20 h-20 rounded-3xl gradient-primary flex items-center justify-center shadow-glow-primary mx-auto">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h2 className="mt-8 text-3xl font-display font-bold">
            <span className="text-gradient-hero">Aarogya Nigrani</span>
          </h2>
          <p className="mt-3 text-white/50 text-sm leading-relaxed">
            Smart Public Health Management System for Solapur Municipal Corporation — disease surveillance,
            citizen engagement, and infrastructure optimization.
          </p>
          <div className="mt-10 space-y-3 text-left">
            {[
              { icon: Activity, label: "Real‑time disease trend monitoring" },
              { icon: MapPin, label: "Ward‑level facility and bed tracking" },
              { icon: Users, label: "Role-based access for citizens, staff & admins" },
            ].map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.03] px-4 py-3"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-white/60" />
                </div>
                <span className="text-sm text-white/70">{label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── RIGHT PANEL (Form) ── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-6"
        >
          {/* Mobile header */}
          <div className="text-center lg:hidden">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-glow mx-auto">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h2 className="mt-4 text-xl font-display font-bold">Aarogya Nigrani</h2>
            <p className="text-sm text-muted-foreground mt-1">Sign in or create an account</p>
          </div>

          <div className="hidden lg:block">
            <h2 className="text-2xl font-display font-bold text-foreground">Welcome back</h2>
            <p className="text-sm text-muted-foreground mt-1">Sign in to access your workspace</p>
          </div>

          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2 h-11 rounded-xl bg-muted/60">
              <TabsTrigger value="signin" className="rounded-lg text-sm font-medium">Sign In</TabsTrigger>
              <TabsTrigger value="signup" className="rounded-lg text-sm font-medium">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signin-email" className="text-sm font-medium">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="signin-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 rounded-xl"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="signin-password" className="text-sm font-medium">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-11 rounded-xl"
                    onKeyDown={(e) => e.key === "Enter" && handleAuth("signin")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <Button
                className="w-full h-11 rounded-xl gradient-primary text-white hover:opacity-90 transition-opacity font-medium"
                onClick={() => handleAuth("signin")}
                disabled={loading}
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign In"}
              </Button>
            </TabsContent>

            <TabsContent value="signup" className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-email" className="text-sm font-medium">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 rounded-xl"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password" className="text-sm font-medium">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-11 rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Role</Label>
                <Select value={role} onValueChange={setRole}>
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      { value: "citizen", label: "Citizen", desc: "Access facilities and health info" },
                      { value: "staff", label: "Hospital Staff", desc: "Manage facility operations" },
                      { value: "admin", label: "SMC Admin", desc: "District-level oversight" },
                    ].map((r) => (
                      <SelectItem key={r.value} value={r.value}>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{r.label}</span>
                          <span className="text-xs text-muted-foreground">— {r.desc}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                className="w-full h-11 rounded-xl gradient-primary text-white hover:opacity-90 transition-opacity font-medium"
                onClick={() => handleAuth("signup")}
                disabled={loading}
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Account"}
              </Button>
            </TabsContent>
          </Tabs>

          {/* Demo Login Section */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="text-center mb-4">
              <p className="text-sm font-medium text-muted-foreground">Quick Demo Access</p>
              <p className="text-xs text-muted-foreground mt-1">Try the platform instantly without signing up</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {[
                { role: "citizen" as const, label: "Citizen Portal Demo", icon: MapPin, desc: "Explore health services", color: "bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20 hover:bg-blue-100 dark:hover:bg-blue-500/15" },
                { role: "staff" as const, label: "Hospital Staff Demo", icon: Stethoscope, desc: "Facility management", color: "bg-teal-50 dark:bg-teal-500/10 border-teal-200 dark:border-teal-500/20 hover:bg-teal-100 dark:hover:bg-teal-500/15" },
                { role: "admin" as const, label: "Admin Portal Demo", icon: Shield, desc: "District oversight", color: "bg-violet-50 dark:bg-violet-500/10 border-violet-200 dark:border-violet-500/20 hover:bg-violet-100 dark:hover:bg-violet-500/15" },
              ].map((demo) => {
                const Icon = demo.icon;
                return (
                  <button
                    key={demo.role}
                    onClick={() => handleDemoLogin(demo.role)}
                    disabled={loading}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${demo.color} disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-white dark:bg-background flex items-center justify-center border border-border/40 shrink-0">
                      <Icon className="w-4 h-4 text-foreground" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-foreground">{demo.label}</p>
                      <p className="text-xs text-muted-foreground">{demo.desc}</p>
                    </div>
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                    ) : (
                      <div className="text-xs font-semibold text-primary">Try Now →</div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
