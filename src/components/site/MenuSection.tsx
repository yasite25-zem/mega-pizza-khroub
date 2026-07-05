import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Heart, Plus, Search, Star } from "lucide-react";
import { toast } from "sonner";
import { categories, menu, type CategoryId, type Price, type MenuItem } from "@/data/menu";
import { resolveImage } from "@/data/menu-images";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

function minPrice(p: Price): number {
  if (typeof p === "number") return p;
  return Math.min(...Object.values(p as Record<string, number>));
}

function priceLabel(p: Price): string {
  if (typeof p === "number") return `${p} DA`;
  return `from ${minPrice(p)} DA`;
}

const FAV_KEY = "lmp:favs";

export function MenuSection() {
  const { addItem } = useCart();
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<CategoryId | "all">("all");
  const [favs, setFavs] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const raw = window.localStorage.getItem(FAV_KEY);
      if (raw) setFavs(new Set(JSON.parse(raw) as string[]));
    } catch {
      /* noop */
    }
  }, []);

  const toggleFav = async (name: string) => {
    setFavs((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
        toast("Removed from favorites");
      } else {
        next.add(name);
        toast.success("Added to favorites");
      }
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(FAV_KEY, JSON.stringify([...next]));
        } catch {
          /* noop */
        }
      }
      return next;
    });

    if (user?.id) {
      try {
        const nextFavorites = Array.from(new Set([...favs, name]));
        await supabase.from("user_profiles").upsert(
          {
            id: user.id,
            favorite_items: nextFavorites,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" },
        );
      } catch {
        // noop
      }
    }
  };

  const addToCart = (item: MenuItem) => {
    addItem(item);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu.filter((m) => {
      if (active !== "all" && m.category !== active) return false;
      if (m.name.toLowerCase().startsWith("supp.")) return false; // hide toppings from grid
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        (m.description ?? "").toLowerCase().includes(q)
      );
    });
  }, [query, active]);

  const grouped = useMemo(() => {
    const map = new Map<CategoryId, MenuItem[]>();
    filtered.forEach((i) => {
      const arr = map.get(i.category) ?? [];
      arr.push(i);
      map.set(i.category, arr);
    });
    return map;
  }, [filtered]);

  return (
    <section id="menu" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">The Menu</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Order from our <span className="text-gradient-gold">full menu</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real photos, real prices — every dish crafted in-house daily.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <div className="glass relative rounded-full shadow-soft">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pizza, tacos, seafood, desserts…"
              className="w-full rounded-full bg-transparent py-4 pl-12 pr-5 text-sm outline-none ring-primary/40 focus:ring-2"
              aria-label="Search menu"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <FilterChip active={active === "all"} onClick={() => setActive("all")}>
            <span className="mr-1">✨</span> All
          </FilterChip>
          {categories.map((c) => (
            <FilterChip
              key={c.id}
              active={active === c.id}
              onClick={() => setActive(c.id)}
            >
              <span className="mr-1">{c.icon}</span>
              {c.label}
            </FilterChip>
          ))}
        </div>

        <div className="mt-16 space-y-20">
          {categories.map((c) => {
            const items = grouped.get(c.id);
            if (!items?.length) return null;
            return (
              <div key={c.id} id={c.id}>
                <div className="mb-8 flex items-end justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      {items.length} items
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                      <span className="mr-2">{c.icon}</span>
                      {c.label}
                    </h3>
                  </div>
                  <div className="hidden h-px flex-1 self-end bg-gradient-to-r from-transparent via-border to-transparent mx-6 sm:block" />
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, i) => {
                    const img = resolveImage(item.name, item.category);
                    const fav = favs.has(item.name);
                    return (
                      <motion.article
                        key={item.name + i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
                        className="group relative flex flex-col overflow-hidden rounded-3xl bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <img
                            src={img}
                            alt={item.name}
                            loading="lazy"
                            width={1024}
                            height={768}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          <button
                            onClick={() => toggleFav(item.name)}
                            aria-label="Toggle favorite"
                            className="glass absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full transition-transform hover:scale-110"
                          >
                            <Heart
                              className={`h-4 w-4 transition-colors ${
                                fav ? "fill-primary text-primary" : "text-white"
                              }`}
                            />
                          </button>
                          <span className="glass-dark absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white">
                            <Star className="h-3 w-3 fill-secondary text-secondary" />
                            4.{(5 + (i % 4))}
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-start justify-between gap-3">
                            <h4 className="font-display text-base font-semibold leading-tight text-foreground">
                              {item.name}
                            </h4>
                            <span className="whitespace-nowrap rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                              {priceLabel(item.price)}
                            </span>
                          </div>
                          {item.description && (
                            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                              {item.description}
                            </p>
                          )}
                          <div className="mt-auto pt-4">
                            <button
                              onClick={() => addToCart(item)}
                              className="group/btn flex w-full items-center justify-center gap-2 rounded-full gradient-primary px-5 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:shadow-glow"
                            >
                              <Plus className="h-4 w-4 transition-transform group-hover/btn:rotate-90" />
                              Add to cart
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-24 text-center text-muted-foreground">
              No dishes match "{query}". Try another word.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
        active
          ? "border-transparent gradient-primary text-white shadow-glow"
          : "border-border bg-card/70 text-foreground/80 backdrop-blur hover:border-primary/50 hover:text-primary"
      }`}
    >
      {children}
    </button>
  );
}
