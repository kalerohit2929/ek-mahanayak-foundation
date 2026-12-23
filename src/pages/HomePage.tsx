
import Hero from '../components/Hero';
import About from '../components/About';
import Journey from '../components/Journey';
import Impact from '../components/Impact';
import OurWork from "../components/OurWork"
import Philosophy from '../components/Philosophy';
import JoinMission from '../components/JoinMission';
import Contact from '../components/Contact';
import Foundation from "../components/Foundation"
import BuddhaTeaching from '../components/BuddhaTeaching';

function HomePage() {
  return (
    <main>
      <Hero />

      <Foundation />
      
<BuddhaTeaching/>
      <Journey />

      {/* <Impact /> */}

      <Philosophy />

      <OurWork />

      <JoinMission />

      <About />

      <Contact />
    </main>
  );
}

export default HomePage;
