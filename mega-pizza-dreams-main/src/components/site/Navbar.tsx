import { useEffect, useState } from "react";
import { Menu, Phone, ShoppingBag, User, X, Moon, Sun } from "lucide-react";
import { RESTAURANT } from "@/data/menu";
import { toast } from "sonner";

const links = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const soon = (feature: string) => () => toast(`${feature} — coming very soon`, { description: "We're rolling it out in the next update." });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-3"
      }`}
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <nav
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${
            scrolled
              ? "glass shadow-card"
              : "bg-transparent"
          }`}
        >
          <a href="#home" className="flex items-center gap-2.5 font-display font-bold">
            <span className="grid h-10 w-10 place-items-center rounded-2xl gradient-primary text-white shadow-glow">
              🍕
            </span>
            <span className={`text-lg tracking-tight ${scrolled ? "text-foreground" : "text-white"}`}>
              Mega <span className="text-gradient-gold">Pizza</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary ${
                    scrolled ? "text-foreground/80" : "text-white/90"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={soon("Dark mode")}
              aria-label="Toggle theme"
              className={`hidden h-10 w-10 place-items-center rounded-full transition-colors sm:grid ${
                scrolled ? "hover:bg-muted text-foreground" : "hover:bg-white/10 text-white"
              }`}
            >
              <Moon className="h-4 w-4" />
            </button>
            <button
              onClick={soon("Account")}
              aria-label="Sign in"
              className={`hidden h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors sm:inline-flex ${
                scrolled ? "hover:bg-muted text-foreground" : "hover:bg-white/10 text-white"
              }`}
            >
              <User className="h-4 w-4" /> Sign in
            </button>
            <button
              onClick={soon("Cart")}
              aria-label="Shopping cart"
              className={`relative grid h-10 w-10 place-items-center rounded-full transition-colors ${
                scrolled ? "hover:bg-muted text-foreground" : "hover:bg-white/10 text-white"
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-white">
                0
              </span>
            </button>
            <a
              href={`tel:${RESTAURANT.phoneTel}`}
              className="ml-1 hidden items-center gap-2 rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105 lg:inline-flex"
            >
              <Phone className="h-4 w-4" />
              Order
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className={`grid h-10 w-10 place-items-center rounded-full md:hidden ${
                scrolled ? "hover:bg-muted text-foreground" : "hover:bg-white/10 text-white"
              }`}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl px-3 sm:px-6 md:hidden lg:px-8">
          <div className="glass shadow-card rounded-3xl p-3">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    onClick={() => setOpen(false)}
                    href={l.href}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="grid grid-cols-3 gap-2 pt-2">
                <button onClick={soon("Account")} className="flex items-center justify-center gap-1.5 rounded-2xl border border-border py-3 text-xs font-semibold">
                  <User className="h-3.5 w-3.5" /> Sign in
                </button>
                <button onClick={soon("Dark mode")} className="flex items-center justify-center gap-1.5 rounded-2xl border border-border py-3 text-xs font-semibold">
                  <Sun className="h-3.5 w-3.5" /> Theme
                </button>
                <button onClick={soon("Cart")} className="flex items-center justify-center gap-1.5 rounded-2xl border border-border py-3 text-xs font-semibold">
                  <ShoppingBag className="h-3.5 w-3.5" /> Cart
                </button>
              </li>
              <li className="pt-1">
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="flex items-center justify-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-white shadow-glow"
                >
                  <Phone className="h-4 w-4" /> Order Now
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
