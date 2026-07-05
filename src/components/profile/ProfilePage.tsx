import { createFileRoute } from "@tanstack/react-router";
import { MapPin, ShoppingBag, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [addresses, setAddresses] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user?.id) return;
      const { data: ordersData } = await supabase.from("orders").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
      const { data: profileData } = await supabase.from("user_profiles").select("favorite_items, saved_addresses").eq("id", user.id).maybeSingle();
      setOrders(ordersData ?? []);
      setFavorites((profileData?.favorite_items as string[] | undefined) ?? []);
      setAddresses((profileData?.saved_addresses as string[] | undefined) ?? []);
      setLoading(false);
    };

    loadProfile();
  }, [user]);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <Card className="border-border/60 shadow-xl">
            <CardHeader>
              <CardTitle>User information</CardTitle>
              <CardDescription>{user?.email ?? "Account details"}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-semibold">{user?.email ?? "—"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Full name</p>
                <p className="font-semibold">{user?.user_metadata?.full_name ?? "—"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account created</p>
                <p className="font-semibold">{user?.created_at ? new Date(user.created_at).toLocaleDateString() : "—"}</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="border-border/60 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShoppingBag className="h-4 w-4" /> Order history</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {loading ? <p className="text-sm text-muted-foreground">Loading orders…</p> : orders.length === 0 ? <p className="text-sm text-muted-foreground">No orders yet.</p> : orders.map((order) => (
                  <div key={order.id} className="rounded-2xl border border-border bg-card/70 p-3">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{order.full_name}</p>
                      <span className="text-sm text-muted-foreground">{order.status}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{order.delivery_address}</p>
                    <p className="mt-2 text-sm font-semibold">{order.total_amount} DA</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border/60 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Star className="h-4 w-4" /> Favorite items</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {favorites.length === 0 ? <p className="text-sm text-muted-foreground">No favorites yet.</p> : favorites.map((item) => <div key={item} className="rounded-2xl border border-border bg-card/70 p-3 text-sm">{item}</div>)}
              </CardContent>
            </Card>

            <Card className="border-border/60 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Saved addresses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {addresses.length === 0 ? <p className="text-sm text-muted-foreground">No saved addresses yet.</p> : addresses.map((address) => <div key={address} className="rounded-2xl border border-border bg-card/70 p-3 text-sm">{address}</div>)}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
