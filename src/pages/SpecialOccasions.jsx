import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { PartyPopper, Heart, Calendar, Gift, Camera, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const SpecialOccasions = () => {
  const occasions = [
    {
      title: 'Weddings',
      subtitle: 'The Bridal Glow',
      description: 'Elegant pearls, delicate lace patterns, or the timeless French tip with a twist. Focus on soft, romantic aesthetics.',
      icon: Heart,
      color: 'from-pink-100 to-rose-50'
    },
    {
      title: 'Parties & Nights Out',
      subtitle: 'The Statement Look',
      description: 'Glitter, chrome, and bold colors that shine under the lights. Don\'t be afraid to experiment with length and texture.',
      icon: PartyPopper,
      color: 'from-purple-100 to-indigo-50'
    },
    {
      title: 'Formal Events',
      subtitle: 'Black Tie Elegance',
      description: 'Deep jewel tones, metallic accents, and refined matte finishes. Sophistication is the key for red-carpet-worthy hands.',
      icon: Gift,
      color: 'from-slate-200 to-gray-100'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Nails for Special Occasions: Weddings, Parties & Galas | Nails Quiz</title>
        <meta name="description" content="Find the perfect nail style for your next big event. Expert recommendations for bridal nails, party styles, and formal black-tie manicures." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=1600&q=80" 
            alt="Glamorous party celebration" 
            className="w-full h-full object-cover opacity-40 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-gray-900/50"></div>
        </div>
        
        <div className="relative z-10 text-center space-y-6 container px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-yellow-500/20"
          >
            <PartyPopper className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Event Ready Nails</h1>
          <p className="text-xl text-gray-300 max-w-xl mx-auto">
            Your dress is perfect. Your hair is set. Now, let's perfect the final detail.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-5xl py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {occasions.map((occ, index) => (
            <motion.div
              key={occ.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-[2.5rem] p-8 bg-gradient-to-br ${occ.color} border border-white shadow-xl hover:scale-[1.02] transition-transform flex flex-col items-center text-center space-y-6`}
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg text-gray-900">
                <occ.icon className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{occ.subtitle}</span>
                <h3 className="text-2xl font-bold text-gray-900">{occ.title}</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{occ.description}</p>
            </motion.div>
          ))}
        </div>

        <section className="mt-32 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-yellow-500">
              <Camera className="w-6 h-6" />
              <span className="font-bold uppercase tracking-wider text-sm">Photo Ready</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">Don't hide your hands in photos.</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether it's holding a bouquet, clinking a glass, or a close-up ring shot—your nails will be in the spotlight. Make sure they reflect the occasion perfectly.
            </p>
          </div>
          <div className="bg-gray-50 rounded-[3rem] p-12 text-center space-y-8 border border-gray-100 shadow-inner">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="text-2xl font-bold">Have an upcoming event?</h3>
            <p className="text-gray-500">
              Tell us what you're wearing and where you're going, and we'll find the match.
            </p>
            <Link to="/quiz">
              <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white w-full py-8 rounded-2xl text-xl font-bold shadow-2xl">
                Start Planning My Nails
              </Button>
            </Link>
          </div>
        </section>
      </div>

      <footer className="py-20 text-center">
        <div className="flex items-center justify-center gap-2 text-gray-300 mb-4">
          <Sparkles className="w-5 h-5" />
          <span className="font-bold">Nails Quiz</span>
        </div>
      </footer>
    </div>
  );
};

export default SpecialOccasions;
