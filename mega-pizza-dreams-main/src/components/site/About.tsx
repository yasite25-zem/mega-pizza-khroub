import { motion } from "motion/react";
import { Trees, Clock, Wallet, Users } from "lucide-react";
import heroImg from "@/assets/hero-main.jpg";

const facts = [
  { icon: Clock, label: "Open Daily", value: "Until 10:00 PM" },
  { icon: Trees, label: "Outdoor Seating", value: "Family friendly" },
  { icon: Wallet, label: "Price Range", value: "100 – 1000 DZD" },
  { icon: Users, label: "All-you-can-eat", value: "Available" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink text-white py-24 sm:py-32">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "var(--gradient-radial-warm)" }} />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -left-4 -top-4 h-40 w-40 rounded-full bg-primary/40 blur-3xl" />
          <img
            src={heroImg}
            alt="La Mega Pizza Khroub restaurant"
            loading="lazy"
            className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-elegant"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
            About La Mega Pizza
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            A local favourite in the heart of <span className="text-gradient-gold">El Khroub</span>
          </h2>
          <p className="mt-5 text-base text-white/75">
            La Mega Pizza Khroub is one of the most popular restaurants in El Khroub, offering
            pizzas, seafood, grilled dishes, tacos, desserts and much more. We welcome families
            and friends in a comfortable atmosphere with outdoor seating and generous portions
            at affordable prices.
          </p>
          <p className="mt-4 text-base text-white/70">
            Fresh dough, quality ingredients and a wood-fired approach make every visit worth it —
            whether you drop in for lunch, dinner or a late-night dessert in Constantine.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3">
            {facts.map((f) => (
              <li
                key={f.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
              >
                <f.icon className="h-5 w-5 text-secondary" />
                <div className="mt-2 text-xs uppercase tracking-widest text-white/60">
                  {f.label}
                </div>
                <div className="mt-0.5 font-display text-base font-semibold">{f.value}</div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
