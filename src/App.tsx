import { SiteNav } from './components/SiteNav';
import { Hero } from './components/Hero';
import { FeaturedSystems } from './components/FeaturedSystems';
import { ProjectIndex } from './components/ProjectIndex';
import { BackgroundAndSkills } from './components/BackgroundAndSkills';
import { ContactTerminal } from './components/ContactTerminal';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteNav />
      <main id="main-content">
        <Hero />
        <FeaturedSystems />
        <ProjectIndex />
        <BackgroundAndSkills />
        <ContactTerminal />
      </main>
    </>
  );
}

export default App;
