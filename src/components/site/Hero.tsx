import { motion } from "motion/react";
import { Phone, Star, Sparkles, Trees, Wallet, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-main.jpg";
import { RESTAURANT } from "@/data/menu";

const badges = [
  { icon: Star, text: `${RESTAURANT.rating} · ${RESTAURANT.reviewCount} reviews` },
  { icon: Wallet, text: "100 – 1000 DZD" },
  { icon: Trees, text: "Outdoor seating" },
  { icon: Sparkles, text: "All-you-can-eat" },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Wood-fired pizza with melted cheese being pulled from a fresh pie"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/90" />
      <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-radial-warm)" }} />

      {/* floating orbs */}
      <div className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-primary/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-secondary/25 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-4 pt-24 pb-16 text-center sm:px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open now · El Khroub, Constantine
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-5xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Craft pizza,{" "}
          <span className="text-gradient-gold">delivered fresh</span>
          <br />
          from El Khroub
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg"
        >
          Wood-fired pizzas, French tacos, seafood, grilled classics and desserts.
          Order in minutes, savor in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#menu"
            className="group inline-flex items-center gap-2 rounded-full gradient-primary px-8 py-4 text-sm font-semibold text-white shadow-glow transition-all hover:scale-105 hover:shadow-elegant"
          >
            Explore Menu
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={`tel:${RESTAURANT.phoneTel}`}
            className="glass inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            <Phone className="h-4 w-4" /> Call {RESTAURANT.phone}
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {badges.map((b, i) => (
            <li
              key={i}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white"
            >
              <b.icon className="h-3.5 w-3.5 text-secondary" />
              {b.text}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* fade to next section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
