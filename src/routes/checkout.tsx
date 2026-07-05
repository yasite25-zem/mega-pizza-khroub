import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Loader2, MapPin, Navigation, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name ?? "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [allergyNotes, setAllergyNotes] = useState("");
  const [geoLocation, setGeoLocation] = useState("");
  const [manualLocation, setManualLocation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const summary = useMemo(
    () => [
      { label: "Subtotal", value: `${subtotal} DA` },
      { label: "Delivery", value: `${deliveryFee} DA` },
      { label: "Total", value: `${total} DA` },
    ],
    [deliveryFee, subtotal, total],
  );

  const handleLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported in this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextValue = `${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}`;
        setGeoLocation(nextValue);
        setAddress((current) => current || nextValue);
        toast.success("Location captured successfully.");
      },
      () => toast.error("Unable to access your location."),
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!items.length) {
      toast.error("Your cart is empty.");
      return;
    }

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();
    if (!trimmedName || !trimmedPhone || !trimmedAddress) {
      toast.error("Please fill in your full name, phone number, and delivery address.");
      return;
    }

    if (!/^\+?[0-9\s-]{7,15}$/.test(trimmedPhone)) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const orderPayload = {
        user_id: user?.id ?? null,
        full_name: trimmedName,
        phone_number: trimmedPhone,
        delivery_address: trimmedAddress,
        geo_location: geoLocation || manualLocation || null,
        notes: notes.trim() || null,
        allergy_notes: allergyNotes.trim() || null,
        status: "pending",
        total_amount: total,
        items: items,
        created_at: new Date().toISOString(),
      };

      const { error: orderError } = await supabase.from("orders").insert(orderPayload);
      if (orderError) throw orderError;

      await supabase.from("user_profiles").upsert(
        {
          id: user?.id,
          full_name: trimmedName,
          phone_number: trimmedPhone,
          saved_addresses: [trimmedAddress, ...(user?.id ? [] : [])],
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" },
      );

      toast.success("Order placed successfully.");
      clearCart();
      navigate({ to: "/account" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to place your order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Sign in to continue</CardTitle>
            <CardDescription>You need an account to place an order.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => navigate({ to: "/auth", search: { redirect: "/checkout" } })}>
              Continue to sign in
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="border-border/60 shadow-xl">
          <CardHeader>
            <CardTitle>Checkout</CardTitle>
            <CardDescription>Every order is saved to Supabase and ready for the kitchen.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full name</Label>
                  <Input id="fullName" value={fullName} onChange={(event) => setFullName(event.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone number</Label>
                  <Input id="phone" value={phone} onChange={(event) => setPhone(event.target.value)} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Delivery address</Label>
                <Input id="address" value={address} onChange={(event) => setAddress(event.target.value)} required />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="geo">Browser geolocation</Label>
                  <Input id="geo" value={geoLocation} onChange={(event) => setGeoLocation(event.target.value)} placeholder="Latitude, longitude" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manual">Manual map selection</Label>
                  <Input id="manual" value={manualLocation} onChange={(event) => setManualLocation(event.target.value)} placeholder="Enter a landmark or area" />
                </div>
              </div>

              <Button type="button" variant="outline" className="w-full" onClick={handleLocation}>
                <Navigation className="mr-2 h-4 w-4" /> Use current location
              </Button>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Any special instructions?" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="allergy">Allergy notes</Label>
                <Textarea id="allergy" value={allergyNotes} onChange={(event) => setAllergyNotes(event.target.value)} placeholder="Mention allergies or dietary restrictions" />
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Place order
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-xl">
          <CardHeader>
            <CardTitle>Order summary</CardTitle>
            <CardDescription>Review your selected items before payment.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-2xl border border-border bg-card/80 p-3">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Qty {item.quantity}</p>
                  </div>
                  <p className="font-semibold">{item.price * item.quantity} DA</p>
                </div>
              ))}
            </div>
            <div className="space-y-2 rounded-3xl border border-border bg-muted/40 p-4">
              {summary.map((row) => (
                <div key={row.label} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className="font-semibold">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="rounded-3xl border border-primary/20 bg-primary/10 p-4 text-sm text-primary">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4" />
                <span>Delivery is available across El Khroub and nearby areas.</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
