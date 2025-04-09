import HeroSection from "./components/HeroSection";
import Inducement from "./components/Inducement";
import Navigation from "./components/Navigation";
import News from "./components/News";
import Services from "./components/Services";

export default function Home() {
  return (
    <>
    <HeroSection />
    <Navigation/>
    <Inducement/>
    <Services/>
    <News/>
    </>
  );
}
