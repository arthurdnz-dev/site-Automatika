import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AutomationServices from './components/AutomationServices';
import CustomAutomation from './components/CustomAutomation';
import AutomationExamples from './components/AutomationExamples';
import Solutions from './components/Solutions';
import Benefits from './components/Benefits';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <Hero />
      <AutomationServices />
      <CustomAutomation />
      <AutomationExamples />
      <Solutions />
      <Benefits />
      <HowItWorks />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;