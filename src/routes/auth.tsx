import { createFileRoute } from "@tanstack/react-router";
import { AuthShell } from "@/components/auth/AuthShell";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
});

function AuthPage() {
  return <AuthShell />;
}
