import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  Sparkles, 
  Wand2, 
  Star, 
  Camera, 
  Heart, 
  ChevronDown, 
  ChevronUp, 
  Palette, 
  Scissors, 
  Layers 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NailDesigns = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const designs = [
    {
      title: 'Minimalist Chic & Clean Girl Aesthetic',
      tag: 'Timeless',
      description: 'The "Clean Girl" nail aesthetic focuses on understated elegance. Think sheer nudes, milky whites, and delicate micro-French tips that look expensive and professional.',
      features: ['Micro French Tips', 'Single Dot Accents', 'Sheer Nude Bases', 'Milky White Polish'],
      icon: Wand2
    },
    {
      title: 'Maximalist Art & 3D Textures',
      tag: 'Bold',
      description: 'Push the boundaries with textured nail art. From chrome powder finishes to 3D charms and intricate hand-painted designs that transform your nails into miniature canvases.',
      features: ['Chrome Powder', 'Gemstone Inlays', 'Graphic Patterns', '3D Textured Art'],
      icon: Sparkles
    },
    {
      title: 'Nature Inspired & Organic Textures',
      tag: 'Organic',
      description: 'Earthy aesthetics that pull inspiration from the natural world. Marble effects, tortoiseshell patterns, and botanical elements create a grounded yet sophisticated look.',
      features: ['Marble Effects', 'Pressed Flowers', 'Earthy Terrazzo', 'Tortoiseshell Patterns'],
      icon: Heart
    }
  ];

  const categories = [
    {
      title: 'Seasonal Trends',
      icon: Palette,
      content: 'From bright neons in summer to moody bordeaux in winter, nail designs shift with the seasons. Stay updated with our seasonal trend reports.'
    },
    {
      title: 'Occasion Specific',
      icon: Scissors,
      content: 'Whether it is a high-stakes job interview or your wedding day, the right design speaks volumes. We categorize designs by event impact.'
    },
    {
      title: 'Technical Finishes',
      icon: Layers,
      content: 'Matte, high-gloss, velvet, or cat-eye effects. The finish of your design is just as important as the color itself.'
    }
  ];

  const faqs = [
    {
      question: "What are the most popular nail designs in 2026?",
      answer: "Currently, 'Chrome' finishes, 'Velvet' nails, and '3D Jelly' designs are dominating the trends. Minimalist 'Micro-French' tips also remain a top choice for those seeking a professional yet trendy look."
    },
    {
      question: "How do I choose a design that suits my hand shape?",
      answer: "For shorter fingers, vertical lines or angled French tips can create an elongating effect. If you have wider nail beds, dark colors or minimalist center-aligned art can help slim the appearance of the nail."
    },
    {
      question: "Can I do complex nail art on natural nails?",
      answer: "Absolutely! While extensions provide more surface area, natural nails can host beautiful art like minimalist dots, fine line work, and even detailed stickers or decals."
    },
    {
      question: "How long does a complex nail design usually last?",
      answer: "A well-applied gel design typically lasts 2-3 weeks without chipping. 3D charms may require extra care to prevent snagging on clothing."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Nail Design Trends 2026: Art Inspiration & Professional Ideas | Nails Quiz</title>
        <meta name="description" content="Discover the latest nail design trends for 2026. From minimalist chic to bold 3D art, find the perfect manicure inspiration for your style and personality." />
        <meta name="keywords" content="nail designs, nail art inspiration, 2026 nail trends, minimalist nails, chrome nails, 3D nail art, french tips, manicure ideas" />
      </Helmet>

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-rose-50 to-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-400 rounded-3xl flex items-center justify-center mx-auto shadow-xl rotate-3"
          >
            <TrendingUp className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight">Trending Nail Designs</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Expertly curated inspiration for every aesthetic. From high-fashion editorial looks to practical daily styles, find your next signature manicure here.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 text-pink-500"><Star size={40} /></div>
          <div className="absolute bottom-20 right-20 text-rose-500 rotate-12"><Camera size={60} /></div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-5xl py-12 space-y-24">
        {/* Main Design Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {designs.map((design, index) => (
            <motion.div
              key={design.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 transition-opacity">
                <design.icon className="w-12 h-12 text-pink-500" />
              </div>
              <span className="inline-block px-3 py-1 bg-pink-100 text-pink-700 text-xs font-bold rounded-full mb-4">
                {design.tag}
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{design.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {design.description}
              </p>
              <ul className="space-y-3">
                {design.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-tighter">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full"></div>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Detailed Content Section */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-gray-900">Elevate Your Aesthetic</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Nail art is an extension of your personal brand. Understanding the different categories of design helps you communicate better with your technician and achieve a look that truly resonates with your style.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((cat, idx) => (
              <div key={idx} className="bg-rose-50 rounded-3xl p-8 space-y-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <cat.icon className="w-6 h-6 text-pink-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900">{cat.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{cat.content}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-8 bg-gray-50 rounded-[3rem] p-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-gray-800">{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="text-pink-500" /> : <ChevronDown className="text-gray-400" />}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-4"
                    >
                      <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-black rounded-[3rem] p-16 flex flex-col items-center text-center space-y-8 border border-gray-200 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h2 className="text-4xl font-bold text-white">What's your design DNA?</h2>
            <p className="text-gray-400 max-w-md mx-auto text-lg">
              Our advanced analysis tool identifies your unique style profile—from classic sophistication to avant-garde artistry—to recommend the perfect nail art for you.
            </p>
          </div>
          <Link to="/quiz" className="relative z-10">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100 rounded-full px-12 py-8 text-xl font-bold shadow-2xl hover:scale-105 transition-all">
              Get Personalized Inspiration
            </Button>
          </Link>
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
        </section>
      </div>
    </div>
  );
};

export default NailDesigns;

