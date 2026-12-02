import Hero from "@/components/Hero";
import ScanStage from "@/components/ScanStage";
import SelectedWork from "@/components/SelectedWork";
import BuiltWithAI from "@/components/BuiltWithAI";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <ScanStage />
      <SelectedWork />
      <BuiltWithAI />
      <About />
      <Footer />
    </>
  );
}
