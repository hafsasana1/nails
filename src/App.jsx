import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { QuizProvider } from '@/context/QuizContext';
import ScrollToTop from '@/components/ScrollToTop';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Quiz from '@/pages/Quiz';
import NailResults from '@/pages/NailResults';
import Blog from '@/pages/Blog';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import Disclaimer from '@/pages/Disclaimer';
import NailShapes from '@/pages/NailShapes';
import NailTypes from '@/pages/NailTypes';
import ColorMatching from '@/pages/ColorMatching';
import NailDesigns from '@/pages/NailDesigns';
import WeakNails from '@/pages/WeakNails';
import NailCare from '@/pages/NailCare';
import OfficeNails from '@/pages/OfficeNails';
import SpecialOccasions from '@/pages/SpecialOccasions';
import NailHealthGuide from '@/pages/blog/NailHealthGuide';
import SeasonalNailCareGuide from '@/pages/blog/SeasonalNailCareGuide';
import NailColorMatchingGuide from '@/pages/blog/NailColorMatchingGuide';
import SolarPinkAndWhiteNails from '@/pages/blog/SolarPinkAndWhiteNails';
import WhatArePinkAndWhiteNails from '@/pages/blog/WhatArePinkAndWhiteNails';
import NailShapeChart from '@/pages/blog/NailShapeChart';
import HowToShapeAlmondNails from '@/pages/blog/HowToShapeAlmondNails';
import NailTypesGuide from '@/pages/blog/NailTypesGuide';
import NailDesignsGuide from '@/pages/blog/NailDesignsGuide';
import WeakNailsGuide from '@/pages/blog/WeakNailsGuide';
import LifestyleNailsGuide from '@/pages/blog/LifestyleNailsGuide';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <QuizProvider>
        <div className="min-h-screen flex flex-col bg-white">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/results" element={<NailResults />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/nail-health-guide" element={<NailHealthGuide />} />
              <Route path="/blog/seasonal-nail-care-guide" element={<SeasonalNailCareGuide />} />
              <Route path="/blog/nail-color-matching-guide" element={<NailColorMatchingGuide />} />
              <Route path="/blog/solar-pink-and-white-nails" element={<SolarPinkAndWhiteNails />} />
              <Route path="/blog/what-are-pink-and-white-nails" element={<WhatArePinkAndWhiteNails />} />
              <Route path="/blog/nail-shape-chart" element={<NailShapeChart />} />
              <Route path="/blog/how-to-shape-almond-nails" element={<HowToShapeAlmondNails />} />
              <Route path="/blog/natural-gel-acrylic-nails-guide" element={<NailTypesGuide />} />
              <Route path="/blog/trending-nail-designs-guide" element={<NailDesignsGuide />} />
              <Route path="/blog/weak-nails-strength-guide" element={<WeakNailsGuide />} />
              <Route path="/blog/lifestyle-nails-guide" element={<LifestyleNailsGuide />} />
              <Route path="/nail-shapes" element={<NailShapes />} />
              <Route path="/nail-types" element={<NailTypes />} />
              <Route path="/color-matching" element={<ColorMatching />} />
              <Route path="/nail-designs" element={<NailDesigns />} />
              <Route path="/weak-nails" element={<WeakNails />} />
              <Route path="/nail-care" element={<NailCare />} />
              <Route path="/office-nails" element={<OfficeNails />} />
              <Route path="/special-occasions" element={<SpecialOccasions />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </div>
      </QuizProvider>
    </Router>
  );
}

export default App;