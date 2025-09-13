import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import Cocktails from './components/Cocktails.js'
import About from './components/About.js'
import Art from './components/Art.js'
import Menu from './components/Menu.js'
import Contact from './components/Contact.js'

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Cocktails />
      <About />
      <Art />
      <Menu />
      <Contact />
    </main>
  );
};

export default App;
