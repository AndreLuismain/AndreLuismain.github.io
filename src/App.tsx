import { ContactFooter } from './components/ContactFooter';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OtherProjects } from './components/OtherProjects';
import { ResearchSection } from './components/ResearchSection';
import { StackSection } from './components/StackSection';
import { TimelineSection } from './components/TimelineSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F4F4F5]">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProjects />
        <OtherProjects />
        <ResearchSection />
        <StackSection />
        <TimelineSection />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;
