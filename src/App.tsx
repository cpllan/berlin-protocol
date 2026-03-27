
import Hero from './components/Hero';
import PricingTable from './components/PricingTable';
import Guarantee from './components/Guarantee';
import Bonuses from './components/Bonuses';
import QualityAssurance from './components/QualityAssurance';
import Testimonials from './components/Testimonials';
import FAQs from './components/FAQs';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Hero />
      <PricingTable />
      <Guarantee />
      <Bonuses />
      <QualityAssurance />
      <Testimonials />
      <FAQs />
      <PricingTable />
      <Footer />
    </div>
  );
}

export default App;
