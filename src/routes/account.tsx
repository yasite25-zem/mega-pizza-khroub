import { createFileRoute, Link } from "@tanstack/react-router";
import { LogOut, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/account")({
  component: AccountPage,
});

function AccountPage() {
  const { user, signOut, isLoading } = useAuth();

  const handleSignOut = async () => {
    const result = await signOut();
    toast[result.success ? "success" : "error"](result.message ?? "Signed out.");
  };

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
        <div className="w-full max-w-md space-y-4 rounded-3xl border border-border/60 bg-card p-8 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Signed in successfully</p>
              <p className="text-sm text-muted-foreground">{user?.email ?? "Your account"}</p>
            </div>
          </div>
          <Button onClick={handleSignOut} variant="outline" className="w-full" disabled={isLoading}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign out
          </Button>
          <Link to="/" className="block text-center text-sm text-primary hover:underline">
            Return to home
          </Link>
        </div>
      </div>
    </ProtectedRoute>
  );
}
