import { AboutSection } from './components/About/AboutSection';
import { Footer } from './components/Footer/Footer';
import { Hero } from './components/Hero/Hero';
import { Navigation } from './components/Navigation/Navigation';
import { ProjectSection } from './components/Projects/ProjectSection';
import { ThemeProvider } from './theme/ThemeProvider';

function App() {
  return (
    <ThemeProvider>
      <Navigation />
      <main>
        <Hero />
        <AboutSection />
        <ProjectSection />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
