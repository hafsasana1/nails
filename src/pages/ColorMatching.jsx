import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Palette, Droplets, Sun, Moon, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const ColorMatching = () => {
  const tones = [
    {
      title: 'Fair Skin Tones',
      undertone: 'Cool / Pink',
      description: 'For fair skin, the goal is to enhance the natural glow without overpowering it. Soft pastels and sheer pinks work beautifully.',
      colors: ['Soft Pink', 'Baby Blue', 'Lilac', 'Classic Red (Blue-based)'],
      hex: ['#FADADD', '#B0E0E6', '#E6E6FA', '#CC0000']
    },
    {
      title: 'Medium Skin Tones',
      undertone: 'Neutral / Warm',
      description: 'Medium skin has the most versatility. Gold accents, warm nudes, and vibrant oranges really make this skin tone pop.',
      colors: ['Caramel Nude', 'Burnt Orange', 'Mauve', 'Gold Glitter'],
      hex: ['#C68E17', '#CC5500', '#E0B0FF', '#FFD700']
    },
    {
      title: 'Deep Skin Tones',
      undertone: 'Rich / Warm',
      description: 'Bold, high-contrast colors look stunning on deep skin. Think jewel tones, neon accents, and crisp whites.',
      colors: ['Royal Blue', 'Deep Burgundy', 'Bright Fuchsia', 'Opaque White'],
      hex: ['#002366', '#800020', '#FF00FF', '#FFFFFF']
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12">
      <Helmet>
        <title>Nail Color Matching for Your Skin Tone | Nails Quiz</title>
        <meta name="description" content="Discover the best nail polish colors for your skin tone. Expert advice on matching shades for fair, medium, and deep skin tones with cool or warm undertones." />
      </Helmet>

      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full flex items-center justify-center mx-auto">
              <Palette className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Color Matching Guide</h1>
            <p className="text-xl text-gray-600">The Science of Finding Your Perfect Shade</p>
          </div>

          <section className="grid md:grid-cols-2 gap-12 items-center bg-blue-50 rounded-[2.5rem] p-8 md:p-12 border border-blue-100">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900">Understanding Undertones</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                Finding the right nail color isn't just about your skin's surface color; it's about your **undertones**. undertones can be cool, warm, or neutral. 
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <Sun className="w-6 h-6 text-orange-500 shrink-0" />
                  <div>
                    <span className="font-bold text-gray-900">Warm:</span> Yellow, peachy, or golden undertones.
                  </div>
                </li>
                <li className="flex gap-3">
                  <Moon className="w-6 h-6 text-blue-500 shrink-0" />
                  <div>
                    <span className="font-bold text-gray-900">Cool:</span> Pink, red, or bluish undertones.
                  </div>
                </li>
                <li className="flex gap-3">
                  <Droplets className="w-6 h-6 text-purple-500 shrink-0" />
                  <div>
                    <span className="font-bold text-gray-900">Neutral:</span> A mix of both warm and cool.
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square bg-white rounded-full flex items-center justify-center shadow-inner overflow-hidden border-8 border-white/50">
                <div className="grid grid-cols-2 grid-rows-2 w-full h-full rotate-45 scale-110">
                  <div className="bg-pink-400"></div>
                  <div className="bg-indigo-500"></div>
                  <div className="bg-orange-400"></div>
                  <div className="bg-emerald-400"></div>
                </div>
              </div>
              <Sparkles className="absolute -top-4 -right-4 w-12 h-12 text-yellow-400 animate-pulse" />
            </div>
          </section>

          <div className="grid md:grid-cols-3 gap-6">
            {tones.map((tone) => (
              <motion.div
                key={tone.title}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg flex flex-col h-full"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{tone.title}</h3>
                  <span className="text-sm font-semibold text-blue-500">{tone.undertone}</span>
                </div>
                <p className="text-gray-600 text-sm mb-6 flex-grow">{tone.description}</p>
                
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">Recommended Shades</h4>
                  <div className="space-y-2">
                    {tone.colors.map((color, i) => (
                      <div key={color} className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-full border border-gray-100 shadow-sm"
                          style={{ backgroundColor: tone.hex[i] }}
                        ></div>
                        <span className="text-sm font-medium text-gray-700">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <section className="text-center space-y-8 py-12">
            <h2 className="text-3xl font-bold text-gray-900">What's your perfect palette?</h2>
            <p className="text-gray-600 max-w-xl mx-auto text-lg">
              Take our quiz to analyze your skin tone and get a curated palette of colors that will make your manicure unforgettable.
            </p>
            <Link to="/quiz">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-12 py-7 rounded-2xl text-xl shadow-xl hover:shadow-indigo-200 transition-all">
                Get My Color Palette
              </Button>
            </Link>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default ColorMatching;
