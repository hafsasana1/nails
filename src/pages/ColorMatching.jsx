import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Droplets, Sun, Moon, Check, Sparkles, ChevronDown, ChevronUp, Eye, Heart, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const ColorMatching = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const tones = [
    {
      title: 'Fair & Porcelain Tones',
      undertone: 'Cool / Pinkish',
      description: 'The goal for fair skin is to avoid "washing out" the complexion. Soft pastels and sheer pinks add a healthy glow, while high-contrast reds create a classic, expensive look.',
      colors: ['Ballet Slipper Pink', 'Sky Blue', 'Soft Lilac', 'Ruby Red (Cool)'],
      hex: ['#FADADD', '#AED9E0', '#E6E6FA', '#9B111E'],
      keywords: 'fair skin nails, pale skin polish, pastel manicure'
    },
    {
      title: 'Medium & Olive Tones',
      undertone: 'Neutral / Warm / Golden',
      description: 'Medium skin has the highest versatility. Olive undertones shine with warm, earthy shades, while golden medium skin pops with vibrant oranges and metallic bronze.',
      colors: ['Terracotta', 'Sage Green', 'Warm Nude', 'Royal Purple'],
      hex: ['#E2725B', '#BCD4E6', '#D2B48C', '#7851A9'],
      keywords: 'medium skin nails, olive skin manicure, warm polish colors'
    },
    {
      title: 'Deep & Rich Tones',
      undertone: 'Rich / Warm / Espresso',
      description: 'High-pigment, saturated colors look absolutely stunning on deep skin. Neon shades create a striking contrast, while deep jewel tones provide an elegant, regal finish.',
      colors: ['Electric Orange', 'Opaque White', 'Emerald Green', 'Deep Plum'],
      hex: ['#FF5F1F', '#FFFFFF', '#046307', '#4E0733'],
      keywords: 'deep skin nails, dark skin manicure, jewel tone nails'
    }
  ];

  const theories = [
    { title: 'Seasonal Palette', icon: Sun, text: 'Winter skin often prefers high-contrast bolds, while summer skin glows in soft, muted tones.' },
    { title: 'The Vein Test', icon: Eye, text: 'Blue veins usually mean cool undertones; green veins signal warm undertones.' },
    { title: 'Metal Matching', icon: Heart, text: 'If you look better in silver, you are cool. If gold is your metal, you are warm.' }
  ];

  const faqs = [
    {
      question: "Which nail color makes hands look younger?",
      answer: "Warm-toned reds and oranges are often cited as 'anti-aging' because they draw attention away from age spots and veins. Avoid very dark blues or purples if you want a more youthful hand appearance."
    },
    {
      question: "Can I wear neon colors if I have fair skin?",
      answer: "Absolutely! Neons create a high-fashion, high-contrast look on fair skin. Just ensure the neon has a cool base (like electric pink) to harmonize with your undertones."
    },
    {
      question: "What is the most 'professional' nail color?",
      answer: "Sheer nudes, 'Milky' whites, and muted mauves are the industry standards for professional settings. They look clean, intentional, and complement any business attire."
    },
    {
      question: "Should my toe color match my finger color?",
      answer: "It's not a requirement! A popular trend is to stay within the same color family (e.g., light pink on fingers, deep berry on toes) for a coordinated but modern look."
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12">
      <Helmet>
        <title>Nail Color Matching Guide 2026: Best Shades for Your Skin Tone | Nails Quiz</title>
        <meta name="description" content="Master nail color matching. Find the perfect polish for fair, medium, and deep skin tones. Expert advice on undertones, seasonal palettes, and professional colors." />
        <meta name="keywords" content="nail color matching, skin tone manicure, undertone test, best nail polish colors, red nails for skin tone, nude nails, professional nail colors" />
      </Helmet>

      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full flex items-center justify-center mx-auto shadow-2xl">
              <Palette className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-none">The Color Harmony Guide</h1>
            <p className="text-xl text-gray-600">The science of shades and skin tones</p>
          </div>

          {/* Color Theory Section */}
          <section className="bg-indigo-50 rounded-[3rem] p-12 border border-indigo-100 shadow-inner">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-indigo-900">Identifying Your Undertone</h2>
                <p className="text-indigo-700 leading-relaxed text-lg">
                  True color harmony happens when your polish matches the **undertone** of your skin, not just the surface shade.
                </p>
                <div className="space-y-6">
                  {theories.map((theory) => (
                    <div key={theory.title} className="flex gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                        <theory.icon className="w-5 h-5 text-indigo-500" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{theory.title}</h4>
                        <p className="text-sm text-gray-600">{theory.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative group">
                <div className="aspect-square bg-white rounded-[2.5rem] flex items-center justify-center shadow-xl overflow-hidden p-4 border-4 border-white">
                  <div className="grid grid-cols-2 grid-rows-2 w-full h-full rounded-2xl overflow-hidden group-hover:rotate-12 transition-transform duration-700">
                    <div className="bg-rose-400"></div>
                    <div className="bg-amber-400"></div>
                    <div className="bg-indigo-400"></div>
                    <div className="bg-teal-400"></div>
                  </div>
                </div>
                <Camera className="absolute -bottom-4 -right-4 w-12 h-12 text-indigo-300 animate-bounce" />
              </div>
            </div>
          </section>

          {/* Tone Recommendations */}
          <div className="grid md:grid-cols-3 gap-8">
            {tones.map((tone, idx) => (
              <motion.div
                key={tone.title}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-lg flex flex-col h-full relative overflow-hidden group"
              >
                <div className="relative z-10 space-y-6">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-2 block">{tone.undertone}</span>
                    <h3 className="text-2xl font-bold text-gray-900 leading-tight">{tone.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{tone.description}</p>
                  
                  <div className="space-y-4 pt-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                      <Sparkles className="w-3 h-3" />
                      Curated Shades
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {tone.colors.map((color, i) => (
                        <div key={color} className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                          <div 
                            className="w-5 h-5 rounded-full shadow-inner border border-white shrink-0"
                            style={{ backgroundColor: tone.hex[i] }}
                          ></div>
                          <span className="text-[10px] font-bold text-gray-700 truncate">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:scale-125 transition-transform duration-1000">
                  <Palette size={200} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <section className="space-y-8 bg-gray-50 rounded-[3rem] p-12">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Color Matching FAQ</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-gray-800">{faq.question}</span>
                    {openFaq === index ? <ChevronUp className="text-indigo-500" /> : <ChevronDown className="text-gray-400" />}
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-5 border-t border-gray-50"
                      >
                        <p className="text-gray-600 text-sm leading-relaxed mt-4">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section className="bg-gray-900 rounded-[3rem] p-16 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-5xl font-black">Ready for Your Perfect Match?</h2>
              <p className="text-gray-400 max-w-xl mx-auto text-xl">
                Our AI analyzes thousands of skin-color data points to provide you with a personalized palette that guarantees a stunning manicure every time.
              </p>
              <Link to="/quiz">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-500 text-white font-black px-12 py-8 rounded-2xl text-xl shadow-xl transition-all hover:scale-105">
                  Generate My Custom Palette
                </Button>
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default ColorMatching;
