import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Clients from "./components/Clients";
import Rating from "./components/Rating";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Slider from "./components/Slider";
import JobVacancy from "./components/JobVacancy";
import LogoSlider from "./LogoSlider";
import Technologies from "./components/Technologies";
import CEO from "./components/Team";

function App() {
  return (
    <div className="bg-black min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Slider />
      <Services />
      <Technologies />
      <Clients />
      <Rating />
      <JobVacancy/>
      <LogoSlider/>
      <About />
      <CEO />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;