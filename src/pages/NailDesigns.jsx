import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { TrendingUp, Sparkles, Wand2, Star, Camera, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NailDesigns = () => {
  const designs = [
    {
      title: 'Minimalist Chic',
      tag: 'Timeless',
      description: 'Clean lines, single dots, or subtle negative space. This aesthetic is for the modern woman who believes less is more.',
      features: ['Micro French Tips', 'Single Dot Accents', 'Sheer Nude Bases'],
      icon: Wand2
    },
    {
      title: 'Maximalist Art',
      tag: 'Bold',
      description: '3D charms, intricate hand-painted patterns, and vibrant color clashing. Perfect for those who want their nails to be a conversation starter.',
      features: ['Chrome Powder', 'Gemstone Inlays', 'Graphic Patterns'],
      icon: Sparkles
    },
    {
      title: 'Nature Inspired',
      tag: 'Organic',
      description: 'Earthy tones, floral patterns, and textures inspired by stones and minerals like marble or tortoiseshell.',
      features: ['Marble Effects', 'Pressed Flowers', 'Earthy Terrazzo'],
      icon: Heart
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Trending Nail Designs & Art Inspiration | Nails Quiz</title>
        <meta name="description" content="Stay ahead of the trends with our curated guide to nail designs. From minimalist chic to bold maximalist art, find your next manicure inspiration." />
      </Helmet>

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-rose-50 to-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-400 rounded-3xl flex items-center justify-center mx-auto shadow-xl rotate-3"
          >
            <TrendingUp className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight">Nail Design Trends</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From the runways of Paris to your local salon—curated inspiration for your next masterpiece.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 text-pink-500"><Star size={40} /></div>
          <div className="absolute bottom-20 right-20 text-rose-500 rotate-12"><Camera size={60} /></div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-5xl py-12 space-y-20">
        <div className="grid md:grid-cols-3 gap-8">
          {designs.map((design, index) => (
            <motion.div
              key={design.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white rounded-[2rem] p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all"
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

        <section className="bg-gray-50 rounded-[3rem] p-12 flex flex-col items-center text-center space-y-8 border border-gray-200">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-900">What's your design DNA?</h2>
            <p className="text-gray-600 max-w-md">
              Our quiz analyzes your style persona—whether you're classic, edgy, or bohemian—to recommend the perfect nail art.
            </p>
          </div>
          <Link to="/quiz">
            <Button size="lg" className="bg-black text-white hover:bg-gray-800 rounded-full px-12 py-8 text-xl font-bold shadow-2xl hover:scale-105 transition-all">
              Discover My Style
            </Button>
          </Link>
        </section>
      </div>
    </div>
  );
};

export default NailDesigns;
