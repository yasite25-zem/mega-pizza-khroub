import { Facebook, Instagram, Phone, MapPin } from "lucide-react";
import { RESTAURANT } from "@/data/menu";

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-white">
            <span className="grid h-10 w-10 place-items-center rounded-full gradient-primary shadow-glow">
              🍕
            </span>
            <span>Mega <span className="text-gradient-gold">Pizza</span></span>
          </div>
          <p className="mt-4 text-sm text-white/60">
            The best pizza experience in El Khroub — pizzas, tacos, seafood, grilled dishes and desserts, served fresh every day.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {["Home", "Menu", "About", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="hover:text-secondary">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
            Opening Hours
          </h4>
          <ul className="mt-4 space-y-1.5 text-sm text-white/70">
            <li>Monday – Sunday</li>
            <li>11:00 AM – 10:00 PM</li>
            <li className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> Open now
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:${RESTAURANT.phoneTel}`} className="inline-flex items-center gap-2 hover:text-secondary">
                <Phone className="h-4 w-4" /> {RESTAURANT.phone}
              </a>
            </li>
            <li className="inline-flex items-start gap-2 text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {RESTAURANT.address}
            </li>
          </ul>
          <div className="mt-4 flex gap-2">
            <a href={RESTAURANT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={RESTAURANT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-white/50 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} La Mega Pizza Khroub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
