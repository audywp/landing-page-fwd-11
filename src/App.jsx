import Navbar from './components/section/Navbar';
import { Hero } from './components/section/HeroSection';
import { AboutMe } from './components/section/AboutMe';
import { SkillSection } from './components/section/SkillSection';

export default function App() {
  return (
    <main className='bg-background text-primary px-96 py-4 flex flex-col gap-60'>
      <header>
        <Navbar />
      </header>

      <section id='hero-section'>
        <Hero />
      </section>

      <section id='about-me-section'>
        <AboutMe />
      </section>

      <section id='skill-tech-section'>
        <SkillSection />
      </section>
    </main>
  );
}
