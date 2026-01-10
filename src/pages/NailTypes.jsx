import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, CheckCircle, Sparkles, Info, ShieldCheck, ChevronDown, ChevronUp, Zap, HelpCircle, Thermometer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NailTypes = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const types = [
    {
      title: 'Natural Nails',
      subtitle: 'The Organic Choice',
      description: 'Focusing on the health and strength of your own nails. The "Clean Girl" aesthetic starts here, emphasizing hydration and meticulous cuticle care over chemical enhancements.',
      bestFor: 'Healthy nail beds, minimal maintenance lovers, professionals in conservative fields.',
      features: ['No chemical enhancements', 'Focus on cuticle health', 'Breathable for the nail bed', 'Zero removal damage'],
      maintenance: 'Low: Regular buffing, oiling, and monthly trimming.',
      keywords: 'natural nails, healthy nails, organic manicure'
    },
    {
      title: 'Gel Polish (Soft Gel)',
      subtitle: 'Long-Lasting Shine',
      description: 'A light-cured polish that offers incredible shine and 2-3 weeks of chip-free wear. It provides a thin protective layer that helps natural nails grow without breaking.',
      bestFor: 'Active lifestyles, vacations, daily office wear, nail protection.',
      features: ['2-3 weeks of wear', 'Instant drying under UV', 'High-gloss finish', 'Flexible feel'],
      maintenance: 'Medium: Professional soak-off removal every 14-21 days.',
      keywords: 'gel manicure, soft gel nails, long lasting polish'
    },
    {
      title: 'Acrylic Nails',
      subtitle: 'Maximum Strength & Length',
      description: 'The ultimate solution for dramatic transformations. Created by mixing a liquid monomer and powder polymer, acrylics are the hardest enhancement available.',
      bestFor: 'Extremely weak nails, habitual biters, artistic extensions, long-length enthusiasts.',
      features: ['Unmatched durability', 'Hard structural extension', 'Base for complex 3D art', 'Repairable if cracked'],
      maintenance: 'High: Fills required every 2 weeks to cover natural growth.',
      keywords: 'acrylic extensions, hard nails, professional enhancements'
    },
    {
      title: 'Dip Powder (SNS)',
      subtitle: 'The Durable Hybrid',
      description: 'A hybrid between gel and acrylic. Your nail is dipped into a colored powder, then sealed with a clear activator. It is odorless and very strong.',
      bestFor: 'Extra durability without UV light, strengthening natural nails.',
      features: ['No UV light required', 'Extra strength', 'Odourless application', 'Weeks of wear'],
      maintenance: 'Medium-High: Similar to acrylic fills or full removal.',
      keywords: 'dip powder nails, SNS nails, UV free manicure'
    }
  ];

  const comparisonFactors = [
    { title: 'Durability', icon: ShieldCheck, text: 'Acrylics and Dip are the strongest, while Gel offers flexible protection.' },
    { title: 'Application', icon: Zap, text: 'Gel is the fastest; Acrylic and Dip require more technical skill.' },
    { title: 'Health', icon: HelpCircle, text: 'Natural is best for nail health, followed by carefully applied Soft Gel.' }
  ];

  const faqs = [
    {
      question: "Is gel polish bad for your natural nails?",
      answer: "Gel polish itself isn't harmful. Damage typically occurs during improper removal (peeling or scraping). If professionally removed, your natural nails should remain healthy."
    },
    {
      question: "How long should I wait between acrylic sets?",
      answer: "We recommend a 'nail holiday' of 1-2 weeks every 3-4 months to allow the nail plate to rehydrate and check for any signs of fungal infections or thinning."
    },
    {
      question: "Can I switch from acrylic to gel?",
      answer: "Yes! Many people transition to 'Gel-X' or 'Hard Gel' overlays as a lighter alternative to traditional acrylics once their natural nails reach a desired length."
    },
    {
      question: "Does dip powder damage nails more than gel?",
      answer: "Both use similar bonding chemicals. The main difference is the application method. Dip powder often stays on longer, which can lead to more dehydration if not properly conditioned."
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12">
      <Helmet>
        <title>Guide to Nail Types: Gel, Acrylic, Dip & Natural | Nails Quiz</title>
        <meta name="description" content="What nail type is right for you? Compare Natural, Gel, Acrylic, and Dip Powder nails. Learn about maintenance, durability, and health effects in our 2026 guide." />
        <meta name="keywords" content="nail types, gel nails, acrylic nails, dip powder, natural nail care, manicure comparison, nail health, SNS nails" />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg">
              <Layers className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight">The Manicure Spectrum</h1>
            <p className="text-xl text-gray-600">Choosing the right foundation for your style</p>
          </div>

          {/* Quick Comparison Section */}
          <div className="grid md:grid-cols-3 gap-8 bg-teal-50 rounded-[2.5rem] p-10 border border-teal-100">
            {comparisonFactors.map((factor) => (
              <div key={factor.title} className="text-center space-y-3">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                  <factor.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-bold text-teal-900">{factor.title}</h3>
                <p className="text-sm text-teal-700 leading-relaxed">{factor.text}</p>
              </div>
            ))}
          </div>

          {/* Detailed Types */}
          <div className="grid gap-12">
            {types.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group"
              >
                <div className="flex flex-col lg:flex-row gap-12 relative z-10">
                  <div className="flex-1 space-y-6">
                    <div>
                      <span className="text-xs font-black uppercase tracking-widest text-teal-500 mb-2 block">{type.subtitle}</span>
                      <h2 className="text-4xl font-bold text-gray-900">{type.title}</h2>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-lg italic border-l-4 border-teal-100 pl-6">
                      {type.description}
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {type.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 text-gray-700">
                          <CheckCircle className="w-5 h-5 text-teal-500 shrink-0" />
                          <span className="text-sm font-semibold">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:w-1/3">
                    <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 h-full flex flex-col justify-center space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-teal-600">
                          <Thermometer className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Maintenance Level</span>
                        </div>
                        <p className="text-gray-900 font-bold text-sm">{type.maintenance}</p>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-teal-600">
                          <Info className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Best Application</span>
                        </div>
                        <p className="text-gray-600 text-xs leading-relaxed">{type.bestFor}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform">
                  <Layers size={200} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <section className="space-y-8 bg-slate-900 rounded-[3rem] p-12 text-white">
            <h2 className="text-3xl font-bold text-center mb-8">Nail Type Knowledge Base</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/10 transition-colors"
                  >
                    <span className="font-bold text-gray-100">{faq.question}</span>
                    {openFaq === index ? <ChevronUp className="text-teal-400" /> : <ChevronDown className="text-gray-500" />}
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-5"
                      >
                        <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section className="bg-teal-500 rounded-[3rem] p-16 text-white text-center shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 space-y-8">
              <Sparkles className="w-16 h-16 text-white mx-auto animate-pulse" />
              <h2 className="text-4xl md:text-5xl font-black">Which Type Suits Your Life?</h2>
              <p className="text-teal-50 max-w-xl mx-auto text-xl leading-relaxed">
                Our algorithm evaluates your job, hobbies, and nail health to recommend the specific chemistry that will last the longest for you.
              </p>
              <Link to="/quiz">
                <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100 font-black px-12 py-8 rounded-2xl text-xl shadow-xl transition-all hover:scale-105">
                  Analyze My Nail Profile
                </Button>
              </Link>
            </div>
            {/* Background elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-transparent pointer-events-none"></div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default NailTypes;
