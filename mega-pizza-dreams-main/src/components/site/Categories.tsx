import { motion } from "motion/react";

const cats = [
  { icon: "🍕", label: "Pizza", href: "#menu" },
  { icon: "🥩", label: "Grill", href: "#menu" },
  { icon: "🍝", label: "Pasta", href: "#menu" },
  { icon: "🐟", label: "Seafood", href: "#menu" },
  { icon: "🥗", label: "Salads", href: "#menu" },
  { icon: "🌮", label: "Tacos", href: "#menu" },
  { icon: "🧇", label: "Desserts", href: "#menu" },
  { icon: "🥤", label: "Drinks", href: "#menu" },
];

export function Categories() {
  return (
    <section className="relative bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Explore</p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
            A menu built for <span className="text-gradient-gold">every craving</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            From wood-fired pizzas to fresh seafood, hand-rolled tacos and homemade desserts.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {cats.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 text-center shadow-soft transition-shadow hover:shadow-elegant"
            >
              <div className="absolute inset-x-0 -top-16 h-32 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-100 opacity-0" />
              <div className="relative text-5xl">{c.icon}</div>
              <div className="relative mt-3 font-display text-base font-semibold text-foreground">
                {c.label}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
