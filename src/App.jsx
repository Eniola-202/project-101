import React from "react";
import Navbar from './components/navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from "./components/Footer.jsx";

const App = () => {
  return (
      <>
          <Navbar />
          <div className="max-w-7xl mx-auto pt-20 px-6">
            <HeroSection />
            <About />
            <Projects />.
            <Contact />
            <Footer />
          </div>
          
      </>
  )
};

export default App;