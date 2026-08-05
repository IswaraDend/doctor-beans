import { useState } from "react";
import { motion } from "framer-motion";
import { Coffee, Snowflake, Cookie } from "lucide-react";

const categories = [
  {
    key: "signature",
    label: "Signature",
    icon: Coffee,
    items: [
      { name: "Doctor's Espresso", desc: "Espresso ganda dengan crema tebal & aroma karamel.", price: "32K" },
      { name: "Gayo Gold Latte", desc: "Kopi Gayo, susu creamy, taburan emas cokelat.", price: "38K" },
      { name: "Toraja Manual Brew", desc: "Diseduh manual, cita rasa fruity dan clean.", price: "35K" },
    ],
  },
  {
    key: "dingin",
    label: "Kopi Dingin",
    icon: Snowflake,
    items: [
      { name: "Kintamani Cold Brew", desc: "Diseduh dingin 18 jam, halus dan menyegarkan.", price: "36K" },
      { name: "Caramel Gold Frappe", desc: "Frappe kopi karamel dengan whipped cream emas.", price: "42K" },
      { name: "Iced Aren Latte", desc: "Espresso, susu segar, gula aren asli.", price: "34K" },
    ],
  },
  {
    key: "kudapan",
    label: "Kudapan",
    icon: Cookie,
    items: [
      { name: "Golden Butter Croissant", desc: "Croissant mentega renyah berlapis emas madu.", price: "28K" },
      { name: "Tiramisu Klasik", desc: "Lapisan kopi, mascarpone, cokelat bubuk.", price: "32K" },
      { name: "Almond Biscotti", desc: "Biskuit panggang dengan almond pilihan.", price: "22K" },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState(categories[0].key);
  const current = categories.find((c) => c.key === active)!;

  return (
    <section id="menu" className="relative bg-ink py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">
            Menu Pilihan
          </span>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Sajian <span className="text-gold-gradient">Terbaik Kami</span>
          </h2>
          <p className="mt-5 text-cream-dim">
            Setiap menu dirancang untuk memberi pengalaman rasa premium dalam
            balutan kemewahan sederhana.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium transition-colors ${
                active === key
                  ? "border-gold bg-gold-gradient text-ink"
                  : "border-gold-soft text-cream-dim hover:text-gold"
              }`}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {current.items.map((item) => (
            <div
              key={item.name}
              className="group rounded-2xl border border-gold-soft bg-ink-card p-7 transition-colors hover:border-gold"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl text-cream">
                  {item.name}
                </h3>
                <span className="whitespace-nowrap font-display text-lg text-gold-gradient">
                  Rp{item.price}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                {item.desc}
              </p>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-gold/40 via-gold-soft to-transparent" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
