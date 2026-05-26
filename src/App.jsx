import Hero from "./components/Hero";
import Consultation from "./components/Consultation";
import Challenges from "./components/Challenges";
import Stats from "./components/Stats";
import Program from "./components/Program";
import WhyChoose from "./components/WhyChoose";
import Testimonials from "./components/Testimonials";
import Refund from "./components/Refund";
import FAQ from "./components/FAQ";
import StickyBar from "./components/StickyBar";

function App() {
  return (
    <div className="app">
      <Hero />
      <Consultation />
      <Challenges />
      <Stats />
      <Program />
      <WhyChoose />
      <Testimonials />
      <Refund />
      <FAQ />
      <StickyBar />
    </div>
  );
}

export default App;
