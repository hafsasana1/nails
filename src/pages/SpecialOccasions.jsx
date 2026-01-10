import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { PartyPopper, Heart, Calendar, Gift, Camera, Sparkles, ChevronDown, ChevronUp, GlassWater, Music, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const SpecialOccasions = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const occasions = [
    {
      title: 'Weddings & Bridal',
      subtitle: 'The Timeless Glow',
      description: 'Ethereal pearls, delicate "something blue" accents, or the reinvented classic French. Bridal nails should complement the ring and the gown without stealing the spotlight.',
      features: ['Pearl Chrome Finishes', 'Delicate Lace Details', 'Sheer Milky Bases', '3D Floral Accents'],
      icon: Heart,
      color: 'from-pink-100 to-rose-50',
      keywords: 'wedding nails, bridal manicure, engagement nails'
    },
    {
      title: 'Galas & Black Tie',
      subtitle: 'Red Carpet Elegance',
      description: 'Sophistication meets high drama. Deep jewel tones, velvet finishes, and refined metallic gold or silver linework are the standards for formal evening events.',
      features: ['Velvet/Magnetic Polish', 'Gold Leaf Accents', 'Deep Bordeaux/Navy', 'High-Gloss Matte Mix'],
      icon: Gift,
      color: 'from-slate-200 to-gray-100',
      keywords: 'formal event nails, black tie manicure, gala style'
    },
    {
      title: 'Parties & Festivals',
      subtitle: 'The Statement Look',
      description: 'Rules are meant to be broken. High-shine glitter, neon graphics, and bold lengths that come alive under the lights. Make your hands part of the party.',
      features: ['Holographic Glitters', 'Neon Geometric Art', 'Extreme Lengths', 'Glow-in-the-dark Accents'],
      icon: PartyPopper,
      color: 'from-purple-100 to-indigo-50',
      keywords: 'party nails, festival nail art, night out manicure'
    }
  ];

  const prepGuide = [
    { title: 'The 48-Hour Rule', icon: Clock, text: 'Get your professional manicure 48 hours before the event to ensure fresh shine while allowing polish to fully set.' },
    { title: 'Coordination', icon: Users, text: 'Bring a photo of your outfit or a swatch of the fabric to your nail technician for perfect color harmony.' },
    { title: 'Emergency Kit', icon: Sparkles, text: 'Keep a small bottle of top coat and a glass file in your clutch for unexpected snags or dullness.' }
  ];

  const faqs = [
    {
      question: "Should my nail color match my dress exactly?",
      answer: "Not necessarily. A complementary color often looks more sophisticated than an exact match. For example, if you're wearing a deep green dress, a soft gold or a muted mauve can look more modern than green nails."
    },
    {
      question: "How far in advance should a bride get her nails done?",
      answer: "We recommend 1-2 days before the wedding. This ensures the manicure is at its peak glossiness and hasn't had time to experience any growth gaps at the cuticle."
    },
    {
      question: "Are press-on nails suitable for special events?",
      answer: "High-quality professional press-ons are an excellent choice for a one-night event, especially if you want a dramatic look that you can't wear to your day job."
    },
    {
      question: "What is the best nail shape for a cocktail party?",
      answer: "Almond or Stiletto shapes are perfect for cocktail events. They add an element of edge and sophistication that pairs beautifully with jewelry and glassware."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Nails for Special Occasions 2026: Weddings, Parties & Galas | Nails Quiz</title>
        <meta name="description" content="Find your perfect event-ready nails. Expert recommendations for bridal manicures, formal black-tie events, and high-energy party styles for 2026." />
        <meta name="keywords" content="special occasion nails, wedding manicure, party nail designs, bridal nail art, gala nails, event prep guide, festive manicures" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=1600&q=80" 
            alt="Glamorous party celebration" 
            className="w-full h-full object-cover opacity-40 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-gray-900/50"></div>
        </div>
        
        <div className="relative z-10 text-center space-y-8 container px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-yellow-500 rounded-3xl flex items-center justify-center mx-auto shadow-2xl rotate-6"
          >
            <Sparkles className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase italic">Event Ready</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-light">
            Your dress is perfect. Your hair is set. <br />
            <span className="text-yellow-400 font-bold">Now, let's perfect the final detail.</span>
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-5xl py-24 space-y-32">
        {/* Main Occasion Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {occasions.map((occ, index) => (
            <motion.div
              key={occ.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-[3rem] p-10 bg-gradient-to-br ${occ.color} border border-white shadow-2xl hover:scale-[1.02] transition-all flex flex-col items-center text-center space-y-8 group`}
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg text-gray-900 group-hover:rotate-12 transition-transform">
                <occ.icon className="w-8 h-8" />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">{occ.subtitle}</span>
                <h3 className="text-3xl font-bold text-gray-900 leading-tight">{occ.title}</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{occ.description}</p>
              <div className="w-full pt-4">
                <div className="flex flex-wrap justify-center gap-2">
                  {occ.features.map(f => (
                    <span key={f} className="text-[9px] font-black bg-white/50 px-3 py-1.5 rounded-full text-gray-700 border border-white/20 uppercase">{f}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Prep Guide Section */}
        <section className="bg-gray-50 rounded-[4rem] p-12 md:p-20 border border-gray-100">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-gray-900">The Event Countdown</h2>
            <p className="text-gray-500">How to ensure your manicure lasts through the last dance.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {prepGuide.map((item) => (
              <div key={item.title} className="space-y-4">
                <div className="flex items-center gap-3 text-yellow-600">
                  <item.icon className="w-5 h-5" />
                  <h4 className="font-black uppercase tracking-tighter">{item.title}</h4>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interaction Section */}
        <section className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 text-rose-500 bg-rose-50 px-4 py-2 rounded-full">
              <Camera className="w-5 h-5" />
              <span className="font-black uppercase tracking-widest text-xs">Photo Ready Hands</span>
            </div>
            <h2 className="text-5xl font-black text-gray-900 leading-tight">Don't hide your hands in the frame.</h2>
            <p className="text-xl text-gray-600 leading-relaxed font-light">
              Whether it's holding a bouquet, raising a glass for a toast, or a close-up ring shot—your nails will be in the spotlight. Make sure they reflect the importance of the moment.
            </p>
            <div className="flex gap-4">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200"></div>
                ))}
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-sm font-bold text-gray-900">10,000+ Styles Found</span>
                <span className="text-xs text-gray-400">Join the elite community</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900 rounded-[3.5rem] p-16 text-center space-y-10 border border-gray-800 shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                <Calendar className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white leading-tight">Have an upcoming event?</h3>
              <p className="text-gray-400 text-lg">
                Tell us about your dress, your venue, and your vibe. We'll find the specific artistry that completes your look.
              </p>
            </div>
            <Link to="/quiz" className="relative z-10 block">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 w-full py-10 rounded-3xl text-2xl font-black shadow-2xl transition-all hover:translate-y-[-4px]">
                Plan My Nails Now
              </Button>
            </Link>
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent pointer-events-none"></div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8 italic">Occasion Etiquette FAQ</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-3xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
                >
                  <span className="font-bold text-gray-800 text-lg">{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="text-yellow-600" /> : <ChevronDown className="text-gray-400" />}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-6"
                    >
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="py-20 text-center border-t border-gray-50">
        <div className="flex items-center justify-center gap-3 text-gray-200">
          <Sparkles className="w-6 h-6" />
          <span className="font-black tracking-widest uppercase">The Nails Quiz Event Standard</span>
        </div>
      </footer>
    </div>
  );
};

export default SpecialOccasions;
