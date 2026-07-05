import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { toast } from "sonner";

import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const authModeOptions = [
  { key: "login", label: "Login" },
  { key: "signup", label: "Sign up" },
  { key: "forgot", label: "Forgot password" },
] as const;

type AuthMode = (typeof authModeOptions)[number]["key"];

export function AuthShell() {
  const navigate = useNavigate();
  const location = useRouterState({ select: (state) => state.location });
  const { signIn, signUp, forgotPassword, isAuthenticated, isLoading, error, clearError } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const redirectTo = typeof location.search?.redirect === "string" ? location.search.redirect : "/";
      navigate({ to: redirectTo, replace: true });
    }
  }, [isAuthenticated, location.search, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      clearError();
    }
  }, [clearError, error]);

  const title = useMemo(() => {
    switch (mode) {
      case "signup":
        return "Create an account";
      case "forgot":
        return "Reset your password";
      default:
        return "Welcome back";
    }
  }, [mode]);

  const description = useMemo(() => {
    switch (mode) {
      case "signup":
        return "Join the Mega Pizza community and manage your orders.";
      case "forgot":
        return "Enter your email and we’ll send a reset link.";
      default:
        return "Sign in to continue to your account.";
    }
  }, [mode]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      if (mode === "forgot") {
        const result = await forgotPassword(email);
        toast[result.success ? "success" : "error"](result.message ?? "Request completed.");
      } else if (mode === "signup") {
        const result = await signUp(email, password, { fullName });
        if (result.success) {
          toast.success(result.message ?? "Account prepared.");
        } else {
          toast.error(result.message ?? "Unable to create your account.");
        }
      } else {
        const result = await signIn(email, password);
        if (result.success) {
          toast.success(result.message ?? "Signed in.");
        } else {
          toast.error(result.message ?? "Unable to sign in.");
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <Card className="w-full max-w-md border-border/60 shadow-xl">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {authModeOptions.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setMode(option.key)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  mode === option.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="fullName">Full name</Label>
                <Input id="fullName" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Alex Smith" />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required />
            </div>
            {mode !== "forgot" && (
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" required />
              </div>
            )}
            <Button type="submit" className="w-full" disabled={submitting || isLoading}>
              {(submitting || isLoading) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
