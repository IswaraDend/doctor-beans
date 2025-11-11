export default function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-950 text-white text-center px-6">
      <h1 className="text-5xl font-bold mb-4">Doctor Beans ☕</h1>
      <p className="text-lg mb-8 max-w-xl">
        Menyembuhkan hari Anda, satu cangkir kopi sekaligus.
      </p>
      <a
        href="#products"
        className="bg-amber-700 hover:bg-amber-600 transition-colors text-white px-6 py-3 rounded-lg font-semibold"
      >
        Lihat Produk
      </a>
    </div>
  );
}
