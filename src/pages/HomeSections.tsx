import About from '../components/About';
import ContactTerminal from '../components/ContactTerminal';
import InteractiveProjects from '../components/InteractiveProjects';
import FeaturedWork from '../components/FeaturedWork';
import Services from '../components/Services';
import TechStack from '../components/TechStack';
import Testimonials from '../components/Testimonials';
import CompanyStrip from '../components/CompanyStrip';

/**
 * Everything below the portfolio hero, in order of importance: client work,
 * services, demos, about and method, contact. Its own chunk, so the first screen
 * hydrates without it.
 */
export default function HomeSections() {
  return (
    <>
      <CompanyStrip />
      <FeaturedWork />
      <Services />
      <InteractiveProjects />
      <Testimonials />
      <About />
      <TechStack />
      <ContactTerminal />
    </>
  );
}
