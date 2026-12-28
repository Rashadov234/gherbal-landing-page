import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import KeyFigures from './components/KeyFigures/KeyFigures.jsx';
import MostRequested from './components/MostRequested/MostRequested.jsx';
import ExploreData from './components/ExploreData/ExploreData.jsx';
import SectionDirectory from './components/SectionDirectory/SectionDirectory.jsx';
import Platforms from './components/Platforms/Platforms.jsx';
import AboutAndNewsletter from './components/AboutAndNewsletter/AboutAndNewsletter.jsx';
import Footer from './components/Footer/Footer.jsx';

/** The landing page. Components appear here in the same order as on screen. */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <KeyFigures />
        <MostRequested />
        <ExploreData />
        <SectionDirectory />
        <Platforms />
        <AboutAndNewsletter />
      </main>
      <Footer />
    </>
  );
}
