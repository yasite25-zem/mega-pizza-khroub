import { useMemo, useState } from "react";
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";

export function CartDrawer() {
  const { items, subtotal, deliveryFee, total, increaseQuantity, decreaseQuantity, removeItem, clearCart } = useCart();
  const [open, setOpen] = useState(false);

  const hasItems = items.length > 0;
  const summary = useMemo(
    () => [
      { label: "Subtotal", value: `${subtotal} DA` },
      { label: "Delivery", value: `${deliveryFee} DA` },
      { label: "Total", value: `${total} DA` },
    ],
    [deliveryFee, subtotal, total],
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Shopping cart"
        className="relative grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-muted"
      >
        <ShoppingBag className="h-4 w-4" />
        {items.length > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-white">
            {items.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
        )}
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-full max-w-md">
          <SheetHeader>
            <SheetTitle>Your cart</SheetTitle>
            <SheetDescription>Review your order and proceed to checkout.</SheetDescription>
          </SheetHeader>

          {!hasItems ? (
            <div className="mt-8 flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-border p-8 text-center">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">Your cart is empty</h3>
              <p className="mt-2 text-sm text-muted-foreground">Add a few favorites to see them here.</p>
            </div>
          ) : (
            <div className="mt-6 flex h-full flex-col">
              <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.description ?? item.category}</p>
                      </div>
                      <button type="button" onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => decreaseQuantity(item.id)} className="grid h-8 w-8 place-items-center rounded-full border border-border">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-8 text-center font-semibold">{item.quantity}</span>
                        <button type="button" onClick={() => increaseQuantity(item.id)} className="grid h-8 w-8 place-items-center rounded-full border border-border">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="font-semibold">{item.price * item.quantity} DA</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 rounded-3xl border border-border bg-muted/40 p-4">
                {summary.map((row) => (
                  <div key={row.label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{row.label}</span>
                    <span className="font-semibold">{row.value}</span>
                  </div>
                ))}
                <Button variant="outline" className="w-full" onClick={clearCart}>
                  Clear cart
                </Button>
                <Button asChild className="w-full">
                  <Link to="/checkout" onClick={() => setOpen(false)}>
                    Continue to checkout <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
