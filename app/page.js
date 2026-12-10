import Header from "../components/Header";
import Hero from "../components/Hero";
import QuickActions from "../components/QuickActions";
import Story from "../components/Story";
import Calculators from "../components/Calculators";
import Business from "../components/Business";
import AppSection from "../components/AppSection";
import Branches from "../components/Branches";
import Faq from "../components/Faq";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <QuickActions />
        <Story />
        <Calculators />
        <Business />
        <AppSection />
        <Branches />
        <Faq />
      </main>
      <Footer />
    </>
  );
}