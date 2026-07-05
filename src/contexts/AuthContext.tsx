import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

async function ensureUserProfile(user: User | null) {
  if (!user?.id) return;

  try {
    const { error } = await supabase.from("user_profiles").upsert(
      {
        id: user.id,
        full_name: user.user_metadata?.full_name ?? null,
        phone_number: user.user_metadata?.phone_number ?? null,
        favorite_items: [],
        saved_addresses: [],
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" },
    );

    if (error) {
      console.error("Unable to sync user profile", error);
    }
  } catch (error) {
    console.error("Unable to sync user profile", error);
  }
}

type AuthContextValue = {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  signUp: (
    email: string,
    password: string,
    options?: { fullName?: string },
  ) => Promise<{ success: boolean; requiresEmailConfirmation?: boolean; message?: string }>;
  signOut: () => Promise<{ success: boolean; message?: string }>;
  forgotPassword: (email: string) => Promise<{ success: boolean; message?: string }>;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return "An unexpected authentication error occurred.";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const initializeAuth = async () => {
      try {
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession();

        if (!isMounted) {
          return;
        }

        if (sessionError) {
          setError(getErrorMessage(sessionError));
          setUser(null);
          setSession(null);
          return;
        }

        const nextUser = sessionData.session?.user ?? null;
        setSession(sessionData.session ?? null);
        setUser(nextUser);
        await ensureUserProfile(nextUser);
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initializeAuth();

    const { data } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      const nextUser = nextSession?.user ?? null;
      setSession(nextSession ?? null);
      setUser(nextUser);
      setError(null);
      await ensureUserProfile(nextUser);
    });

    return () => {
      isMounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });

      if (signInError) {
        throw signInError;
      }

      const nextUser = data.user ?? null;
      setSession(data.session ?? null);
      setUser(nextUser);
      await ensureUserProfile(nextUser);

      return { success: true, message: "Signed in successfully." };
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email: string, password: string, options?: { fullName?: string }) => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: options?.fullName ? { full_name: options.fullName } : undefined,
        },
      });

      if (signUpError) {
        throw signUpError;
      }

      if (data.session) {
        const nextUser = data.user ?? null;
        setSession(data.session);
        setUser(nextUser);
        await ensureUserProfile(nextUser);
        return { success: true, message: "Account created and signed in." };
      }

      if (data.user) {
        setUser(data.user);
        setSession(null);
        return {
          success: true,
          requiresEmailConfirmation: true,
          message: "Check your email to confirm your account before signing in.",
        };
      }

      return { success: false, message: "Unable to create your account right now." };
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { error: signOutError } = await supabase.auth.signOut();

      if (signOutError) {
        throw signOutError;
      }

      setSession(null);
      setUser(null);
      return { success: true, message: "Signed out successfully." };
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };

  const forgotPassword = async (email: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/auth` : undefined;
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo,
      });

      if (resetError) {
        throw resetError;
      }

      return {
        success: true,
        message: "Password reset instructions were sent to your email.",
      };
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      isAuthenticated: Boolean(user),
      isLoading,
      error,
      signIn,
      signUp,
      signOut,
      forgotPassword,
      clearError,
    }),
    [error, isLoading, session, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
