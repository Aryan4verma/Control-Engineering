import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LayoutDashboard, Package, Inbox, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Toaster, toast } from "sonner";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setChecking(false);
        return;
      }
      setAuthed(true);
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id);
      const admin = roles?.some((r) => r.role === "admin") ?? false;
      setIsAdmin(admin);
      setChecking(false);
    };
    init();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      init();
    });
    return () => subscription.unsubscribe();
  }, []);

  if (checking) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!authed) {
    return (
      <>
        <LoginScreen />
        <Toaster theme="dark" position="top-right" richColors />
      </>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold mb-2">Admin access required</h1>
          <p className="text-muted-foreground mb-6">Your account is signed in but doesn't have admin privileges. Ask an existing admin to grant your user the admin role.</p>
          <button onClick={async () => { await supabase.auth.signOut(); }} className="px-6 py-2 rounded-full bg-gradient-accent text-accent-foreground">Sign out</button>
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/admin" });
  };

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-surface border-r border-border p-6 flex flex-col">
        <div className="font-display font-bold text-xl mb-8">N M ENGINEERS <span className="text-accent text-xs">ADMIN</span></div>
        <nav className="flex-1 space-y-1">
          <NavLink to="/admin" icon={LayoutDashboard} label="Dashboard" exact />
          <NavLink to="/admin/products" icon={Package} label="Products" />
          <NavLink to="/admin/inquiries" icon={Inbox} label="Inquiries" />
        </nav>
        <button onClick={handleSignOut} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
          <LogOut className="w-4 h-4" /> Sign out
        </button>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
      <Toaster theme="dark" position="top-right" richColors />
    </div>
  );
}

function NavLink({ to, icon: Icon, label, exact }: { to: string; icon: typeof LayoutDashboard; label: string; exact?: boolean }) {
  return (
    <Link
      to={to as any}
      activeProps={{ className: "bg-accent/10 text-accent" }}
      activeOptions={{ exact }}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
    >
      <Icon className="w-4 h-4" /> {label}
    </Link>
  );
}

function LoginScreen() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      setLoading(false);
      if (error) toast.error(error.message);
      else toast.success("Account created! Check your email to confirm, then sign in.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setLoading(false);
      if (error) toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-hero">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-8 rounded-2xl bg-surface-elevated border border-border shadow-elevated">
        <h1 className="text-3xl font-bold mb-2">Admin {mode === "signin" ? "Login" : "Sign Up"}</h1>
        <p className="text-sm text-muted-foreground mb-6">Manage products and view inquiries</p>
        <div className="space-y-3">
          <input name="email" type="email" required placeholder="Email" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
          <input name="password" type="password" required minLength={6} placeholder="Password" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
        </div>
        <button disabled={loading} className="w-full mt-5 py-3 rounded-full bg-gradient-accent text-accent-foreground font-semibold disabled:opacity-50">
          {loading ? "Please wait..." : mode === "signin" ? "Sign In" : "Create Account"}
        </button>
        <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="w-full mt-4 text-sm text-muted-foreground hover:text-accent">
          {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
        </button>
        <p className="text-xs text-muted-foreground mt-6 text-center">First user can be granted admin rights via the database.</p>
      </form>
    </div>
  );
}
