import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ayu Pratiwi",
    role: "Pelanggan Setia",
    text: "Latte-nya lembut banget dan suasananya elegan, cocok buat kerja santai sambil ngopi.",
  },
  {
    name: "Raka Firmansyah",
    role: "Food Blogger",
    text: "Dari semua coffee shop yang saya coba, Doctor Beans punya konsistensi rasa terbaik.",
  },
  {
    name: "Nadia Salsabila",
    role: "Pelanggan Setia",
    text: "Tempatnya mewah tapi harganya tetap ramah di kantong. Barista-nya juga ramah sekali.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="relative bg-ink py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">
            Testimoni
          </span>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Kata <span className="text-gold-gradient">Mereka</span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl border border-gold-soft bg-ink-card p-8"
            >
              <Quote className="text-gold/30" size={32} />
              <p className="mt-4 text-sm leading-relaxed text-cream-dim">
                "{t.text}"
              </p>
              <div className="mt-6 flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} className="fill-gold" />
                ))}
              </div>
              <div className="mt-4 border-t border-gold-soft pt-4">
                <p className="font-display text-base text-cream">{t.name}</p>
                <p className="text-xs text-cream-dim">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
