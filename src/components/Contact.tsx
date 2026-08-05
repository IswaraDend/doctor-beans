import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const info = [
  { icon: MapPin, label: "Alamat", value: "Jl. Kopi Nusantara No. 21, Jakarta" },
  { icon: Phone, label: "Telepon", value: "+62 812-3456-7890" },
  { icon: Mail, label: "Email", value: "hello@doctorbeans.id" },
  { icon: Clock, label: "Jam Buka", value: "Setiap Hari, 08.00 - 22.00" },
];

export default function Contact() {
  return (
    <section id="kontak" className="relative bg-ink-soft py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold">
            Kontak Kami
          </span>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Kunjungi <span className="text-gold-gradient">Doctor Beans</span>
          </h2>
          <p className="mt-5 max-w-md text-cream-dim">
            Punya pertanyaan atau ingin memesan untuk acara khusus? Hubungi
            kami, tim kami siap membantu.
          </p>

          <div className="mt-10 space-y-6">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-soft text-gold">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-cream-dim">
                    {label}
                  </p>
                  <p className="text-cream">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          onSubmit={(e) => e.preventDefault()}
          className="rounded-2xl border border-gold-soft bg-ink-card p-8"
        >
          <div className="grid gap-5">
            <div>
              <label className="text-xs uppercase tracking-wide text-cream-dim">
                Nama
              </label>
              <input
                type="text"
                placeholder="Nama Anda"
                className="mt-2 w-full rounded-lg border border-gold-soft bg-transparent px-4 py-3 text-sm text-cream outline-none placeholder:text-cream-dim/60 focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wide text-cream-dim">
                Email
              </label>
              <input
                type="email"
                placeholder="email@anda.com"
                className="mt-2 w-full rounded-lg border border-gold-soft bg-transparent px-4 py-3 text-sm text-cream outline-none placeholder:text-cream-dim/60 focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wide text-cream-dim">
                Pesan
              </label>
              <textarea
                rows={4}
                placeholder="Tulis pesan Anda..."
                className="mt-2 w-full resize-none rounded-lg border border-gold-soft bg-transparent px-4 py-3 text-sm text-cream outline-none placeholder:text-cream-dim/60 focus:border-gold"
              />
            </div>
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-gold-gradient px-8 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-105"
            >
              Kirim Pesan
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
