import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Layers, CheckCircle, Sparkles, Info, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NailTypes = () => {
  const types = [
    {
      title: 'Natural Nails',
      subtitle: 'The Organic Choice',
      description: 'Focusing on the health and strength of your own nails. Best for those who prefer low maintenance and a "clean girl" aesthetic.',
      bestFor: 'Healthy nail beds, minimal maintenance lovers.',
      features: ['No chemical enhancements', 'Focus on cuticle care', 'Easy to change colors'],
      maintenance: 'Low: Regular buffing and hydration.'
    },
    {
      title: 'Gel Polish',
      subtitle: 'Long-Lasting Shine',
      description: 'A liquid polish cured under UV or LED light. It provides a glossy, chip-resistant finish that lasts significantly longer than regular polish.',
      bestFor: 'Active lifestyles, busy professionals, natural nail protection.',
      features: ['2-3 weeks of wear', 'Instant drying', 'High gloss finish'],
      maintenance: 'Medium: Professional removal recommended every 2-3 weeks.'
    },
    {
      title: 'Acrylic Nails',
      subtitle: 'Maximum Strength & Length',
      description: 'A combination of liquid monomer and powder polymer. Acrylics are extremely durable and perfect for creating dramatic length and unique shapes.',
      bestFor: 'Very weak nails, nail biters, dramatic extensions.',
      features: ['Unmatched durability', 'Versatile extensions', 'Solid base for 3D art'],
      maintenance: 'High: Refills needed every 2 weeks as natural nails grow.'
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12">
      <Helmet>
        <title>Nail Types Guide: Natural, Gel, & Acrylic | Nails Quiz</title>
        <meta name="description" content="Compare different nail types to find your perfect match. Learn about the benefits, maintenance, and styles of Natural, Gel, and Acrylic nails." />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full flex items-center justify-center mx-auto">
              <Layers className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Understanding Nail Types</h1>
            <p className="text-xl text-gray-600">From Natural Beauty to Professional Enhancements</p>
          </div>

          <div className="grid gap-8">
            {types.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl hover:shadow-2xl transition-all"
              >
                <div className="flex flex-col lg:flex-row gap-10">
                  <div className="flex-1 space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-teal-500 mb-2 block">{type.subtitle}</span>
                      <h2 className="text-3xl font-bold text-gray-900">{type.title}</h2>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-lg">{type.description}</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {type.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-gray-700">
                          <CheckCircle className="w-5 h-5 text-teal-500" />
                          <span className="text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:w-1/3 space-y-4">
                    <div className="bg-teal-50 rounded-2xl p-6 border border-teal-100">
                      <h3 className="font-bold text-teal-900 mb-3 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5" />
                        Quick Info
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <p className="text-xs font-bold text-teal-600 uppercase tracking-tighter">Best For</p>
                          <p className="text-sm text-gray-700">{type.bestFor}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-teal-600 uppercase tracking-tighter">Maintenance</p>
                          <p className="text-sm text-gray-700">{type.maintenance}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <section className="bg-gray-900 rounded-3xl p-12 text-white overflow-hidden relative">
            <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
              <Sparkles className="w-12 h-12 text-teal-400 mx-auto" />
              <h2 className="text-3xl font-bold">Find Your Type</h2>
              <p className="text-gray-400">
                Are you a low-maintenance natural lover or a high-glam acrylic queen? Let our expert system determine the best nail type for your nail health and lifestyle.
              </p>
              <Link to="/quiz">
                <Button size="lg" className="bg-teal-500 hover:bg-teal-400 text-white font-bold px-10 py-6 rounded-full text-lg">
                  Start My Analysis
                </Button>
              </Link>
            </div>
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default NailTypes;
