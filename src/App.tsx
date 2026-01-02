import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { ThemeProvider } from './contexts/ThemeContext';

import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import About from './pages/About';
import Construction from './pages/Construction';
import InteriorDesign from './pages/InteriorDesign';
import Projects from './pages/Projects';
import Blogs from './pages/Blogs';
import Contact from './pages/Contact';
import Quote from './pages/Quote';
import CivilEngineering from './pages/CivilEngineering';
import ResidentialConstruction from './pages/ResidentialConstruction';
import InteriorDesigns from './pages/InteriorDesigns';
import RenovationRemodeling from './pages/RenovationRemodeling';  
import ProjectManagement from './pages/ProjectManagement';

// Scroll to top component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 100,
      easing: 'ease-out-cubic'
    });
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-white transition-colors duration-300">
          <Topbar />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/construction" element={<Construction />} />
              <Route path="/interior-design" element={<InteriorDesign />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/quote" element={<Quote />} />
              <Route path="/civil-engineering" element={<CivilEngineering />} />
              <Route path="/residential-construction" element={<ResidentialConstruction />} />
              <Route path="/interior-designs" element={<InteriorDesigns />} />
              <Route path="/renovation-remodeling" element={<RenovationRemodeling />} />
              <Route path="/project-management" element={<ProjectManagement />} />
              {/* Add more routes as needed */} 
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;