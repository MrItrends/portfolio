import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import BuiltWithAI from "@/components/BuiltWithAI";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <BuiltWithAI />
      <About />
      <Footer />
    </>
  );
}
