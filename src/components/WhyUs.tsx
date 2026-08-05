import { motion } from "framer-motion";
import { Sparkles, Truck, Clock, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Kualitas Premium",
    desc: "Biji kopi single-origin dipanggang segar setiap minggu.",
  },
  {
    icon: Clock,
    title: "Selalu Segar",
    desc: "Diseduh sesuai pesanan agar rasa & aroma tetap optimal.",
  },
  {
    icon: Truck,
    title: "Antar Cepat",
    desc: "Layanan pesan-antar ke seluruh kota dalam 30 menit.",
  },
  {
    icon: ShieldCheck,
    title: "Higienis Terjamin",
    desc: "Standar kebersihan ketat di setiap tahap penyajian.",
  },
];

export default function WhyUs() {
  return (
    <section id="keunggulan" className="relative bg-ink-soft py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">
            Kenapa Memilih Kami
          </span>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Keunggulan <span className="text-gold-gradient">Doctor Beans</span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-gold-soft p-8 text-center transition-colors hover:border-gold hover:bg-ink-card"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-ink">
                <Icon size={24} strokeWidth={1.75} />
              </span>
              <h3 className="mt-6 font-display text-lg text-cream">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream-dim">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
