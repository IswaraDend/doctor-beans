import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-ink">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
