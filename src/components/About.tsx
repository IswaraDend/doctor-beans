import { motion } from "framer-motion";
import { Leaf, Award, Users } from "lucide-react";
import logo from "../assets/logo-cutout.png";

const points = [
  {
    icon: Leaf,
    title: "Biji Kopi Pilihan",
    desc: "Dipetik langsung dari perkebunan terbaik di Gayo, Toraja, dan Kintamani.",
  },
  {
    icon: Award,
    title: "Diracik Ahli",
    desc: "Barista bersertifikat dengan pengalaman kompetisi nasional & internasional.",
  },
  {
    icon: Users,
    title: "Komunitas Kopi",
    desc: "Ruang nyaman untuk bekerja, berkumpul, dan menikmati momen berharga.",
  },
];

export default function About() {
  return (
    <section id="tentang" className="relative bg-ink-soft py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-[2rem] border border-gold-soft" />
          <div className="absolute inset-6 flex items-center justify-center rounded-[1.5rem] bg-ink-card bg-noise">
            <img src={logo} alt="Doctor Beans" className="w-2/3 max-w-[220px]" />
          </div>
          <div className="absolute -bottom-6 -right-6 rounded-2xl bg-gold-gradient px-6 py-4 shadow-xl shadow-gold-dark/30">
            <p className="font-display text-2xl text-ink">10+</p>
            <p className="text-xs font-medium text-ink/80">Tahun Berkarya</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold">
            Tentang Kami
          </span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-cream sm:text-5xl">
            Kisah di Balik <span className="text-gold-gradient">Doctor Beans</span>
          </h2>
          <p className="mt-6 leading-relaxed text-cream-dim">
            Berawal dari kecintaan pada kopi Nusantara, Doctor Beans lahir
            untuk menghadirkan pengalaman ngopi yang tak sekadar minum, tapi
            juga "menyembuhkan" — meredakan penat, menemani produktivitas, dan
            merayakan kebersamaan. Setiap cangkir adalah hasil racikan penuh
            dedikasi, dari biji hingga sajian akhir.
          </p>

          <div className="mt-10 space-y-6">
            {points.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-soft text-gold">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-display text-lg text-cream">{title}</h3>
                  <p className="mt-1 text-sm text-cream-dim">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
