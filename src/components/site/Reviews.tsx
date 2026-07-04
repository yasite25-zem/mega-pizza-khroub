import { motion } from "motion/react";
import { Star } from "lucide-react";
import { RESTAURANT } from "@/data/menu";

const reviews = [
  {
    name: "Yacine B.",
    rating: 5,
    text: "Best pizza in El Khroub, hands down. The Boisée Poulet is a must-try and the portions are huge.",
  },
  {
    name: "Amina K.",
    rating: 4,
    text: "Went with the family for dinner outside. Kids loved the pancakes, we loved the tacos. Great value.",
  },
  {
    name: "Sofiane M.",
    rating: 5,
    text: "Grilled dorade was fresh and perfectly cooked. Friendly service and cozy outdoor seating.",
  },
  {
    name: "Lina D.",
    rating: 4,
    text: "The tiramisu maison is incredible. Prices are honest and the menu is huge — something for everyone.",
  },
];

export function Reviews() {
  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Reviews</p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
            Loved by <span className="text-gradient-gold">{RESTAURANT.reviewCount}+</span> guests
          </h2>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 shadow-soft">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i <= Math.round(RESTAURANT.rating) ? "fill-secondary text-secondary" : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="font-display text-sm font-bold">{RESTAURANT.rating}</span>
            <span className="text-xs text-muted-foreground">/ 5 on Google</span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm text-foreground/85">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full gradient-primary text-sm font-bold text-white">
                  {r.name.charAt(0)}
                </span>
                <span className="font-display text-sm font-semibold">{r.name}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
