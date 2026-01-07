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
import NailHealthGuide from '@/pages/blog/NailHealthGuide';
import SeasonalNailCareGuide from '@/pages/blog/SeasonalNailCareGuide';
import NailColorMatchingGuide from '@/pages/blog/NailColorMatchingGuide';
import SolarPinkAndWhiteNails from '@/pages/blog/SolarPinkAndWhiteNails';
import WhatArePinkAndWhiteNails from '@/pages/blog/WhatArePinkAndWhiteNails';
import NailShapeChart from '@/pages/blog/NailShapeChart';
import HowToShapeAlmondNails from '@/pages/blog/HowToShapeAlmondNails';
import SummerFrenchTips from '@/pages/blog/SummerFrenchTips';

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
              <Route path="/blog/summer-french-tip-nail-designs" element={<SummerFrenchTips />} />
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