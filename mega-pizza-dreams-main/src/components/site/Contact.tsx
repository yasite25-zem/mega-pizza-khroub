import { motion } from "motion/react";
import { Phone, MapPin, Facebook, Instagram, Navigation } from "lucide-react";
import { RESTAURANT } from "@/data/menu";

export function Contact() {
  return (
    <section id="contact" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
            Come visit us in <span className="text-gradient-gold">El Khroub</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <a
              href={`tel:${RESTAURANT.phoneTel}`}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-elegant"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full gradient-primary text-white">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
                <div className="font-display text-lg font-bold">{RESTAURANT.phone}</div>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full gradient-gold text-ink">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Address</div>
                <div className="font-display text-base font-semibold">{RESTAURANT.address}</div>
                <a
                  href={RESTAURANT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <Navigation className="h-3.5 w-3.5" /> Get directions
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href={RESTAURANT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-border bg-card px-5 py-4 shadow-soft transition-all hover:-translate-y-1 hover:shadow-elegant"
              >
                <Facebook className="h-5 w-5 text-[#1877F2]" />
                <span className="font-display text-sm font-semibold">Facebook</span>
              </a>
              <a
                href={RESTAURANT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-border bg-card px-5 py-4 shadow-soft transition-all hover:-translate-y-1 hover:shadow-elegant"
              >
                <Instagram className="h-5 w-5 text-[#E1306C]" />
                <span className="font-display text-sm font-semibold">Instagram</span>
              </a>
            </div>

            <a
              href={`tel:${RESTAURANT.phoneTel}`}
              className="flex w-full items-center justify-center gap-2 rounded-full gradient-primary px-7 py-4 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
            >
              <Phone className="h-4 w-4" /> Call to Order · {RESTAURANT.phone}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl border border-border shadow-elegant"
          >
            <iframe
              src={RESTAURANT.mapsEmbed}
              title="La Mega Pizza Khroub location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[380px] w-full"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
