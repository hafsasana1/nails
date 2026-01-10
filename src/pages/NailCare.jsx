import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Droplet, Scissors, Sparkles, Clock, CheckCircle2, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NailCare = () => {
  const routineSteps = [
    {
      title: 'Cleaning & Prep',
      description: 'The foundation of any good manicure is a clean surface. Always use a gentle, acetone-free remover even if you aren\'t wearing polish.',
      time: '5 mins',
      icon: Sparkles
    },
    {
      title: 'Shaping & Filing',
      description: 'Use a glass file to prevent splitting. File in one direction only to maintain the structural integrity of the nail tip.',
      time: '10 mins',
      icon: Scissors
    },
    {
      title: 'Hydration & Seal',
      description: 'Apply high-quality cuticle oil followed by a rich hand cream. This seals in moisture and keeps the skin around the nail supple.',
      time: '5 mins',
      icon: Droplet
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Daily Nail Care Routines & Professional Tips | Nails Quiz</title>
        <meta name="description" content="Master the art of nail care with our expert guides. Learn the best routines for cleaning, shaping, and hydrating your nails for long-term health." />
      </Helmet>

      {/* Hero Section */}
      <div className="bg-emerald-50 py-20">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-lg"
          >
            <Droplet className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black text-emerald-900">The Ultimate Nail Care Routine</h1>
          <p className="text-xl text-emerald-700 max-w-xl mx-auto">
            Professional results require consistent care. Follow our expert-vetted routine for healthy, glowing nails.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16 space-y-20">
        <section className="grid md:grid-cols-3 gap-8">
          {routineSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg relative group"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <step.icon className="w-6 h-6 text-emerald-600 group-hover:text-white" />
              </div>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-emerald-500 uppercase">{step.time}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </section>

        <section className="bg-gray-900 rounded-[2.5rem] p-10 md:p-16 text-white overflow-hidden relative">
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Pro Care Tips</h2>
              <ul className="space-y-4">
                {[
                  'Never cut your cuticles; push them back gently.',
                  'Use a base coat to prevent staining.',
                  'Apply top coat every 2-3 days to extend life.',
                  'Keep a travel-size cuticle oil in your bag.'
                ].map((tip) => (
                  <li key={tip} className="flex gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-emerald-500/10 rounded-3xl p-8 border border-emerald-500/20 text-center space-y-4">
              <Heart className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold">Custom Routine</h3>
              <p className="text-sm text-gray-400">
                Everyone's nails are different. Get a care schedule tailored to your specific nail health and needs.
              </p>
              <Link to="/quiz">
                <Button className="w-full bg-emerald-500 hover:bg-emerald-400 text-white py-6 rounded-xl font-bold">
                  Start My Care Plan
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default NailCare;
