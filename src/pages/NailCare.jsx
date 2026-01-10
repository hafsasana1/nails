import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplet, Scissors, Sparkles, Clock, CheckCircle2, Heart, ChevronDown, ChevronUp, Bath, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NailCare = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const routineSteps = [
    {
      title: 'Morning Prep & Shield',
      description: 'Start your day with environmental protection. Apply a hydrating hand serum followed by a lightweight SPF to prevent age spots and UV damage to your nail plate.',
      time: '2 mins',
      icon: Sun,
      color: 'bg-amber-50 text-amber-600'
    },
    {
      title: 'The Cleaning Ritual',
      description: 'Never use metal tools to clean under nails. A soft nail brush and gentle soap remove debris without causing Onycholysis (nail bed separation).',
      time: '3 mins',
      icon: Bath,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'Nightly Restoration',
      description: 'The most critical step. Massaging a high-quality cuticle oil into the matrix (the base of your nail) stimulates blood flow and provides the lipids needed for growth.',
      time: '5 mins',
      icon: Moon,
      color: 'bg-indigo-50 text-indigo-600'
    }
  ];

  const tools = [
    { name: 'Glass File', benefit: 'Prevents micro-tears and splitting of the nail edge.' },
    { name: 'Nail Brush', benefit: 'Gently cleanses without irritating the hyponychium.' },
    { name: 'Orange Stick', benefit: 'The safest way to push back cuticles after a shower.' }
  ];

  const faqs = [
    {
      question: "How often should I apply cuticle oil?",
      answer: "Ideally, twice a day—once in the morning and once before bed. If you wash your hands frequently, keep a travel-size bottle at your desk and apply after every wash."
    },
    {
      question: "Is it safe to cut your own cuticles?",
      answer: "Most dermatologists advise against it. The cuticle is a protective seal that prevents bacteria from entering the nail root. Pushing them back gently is much safer than cutting."
    },
    {
      question: "What causes vertical ridges on nails?",
      answer: "Vertical ridges are often like wrinkles for the nails; they naturally occur with age. However, keeping nails extremely hydrated can significantly minimize their appearance."
    },
    {
      question: "How do I stop my nail polish from chipping?",
      answer: "The key is prep. Dehydrate the nail plate with alcohol before base coat, apply thin layers, and 'cap' the free edge with each layer of polish and top coat."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Nail Care Routine 2026: Professional Tips & Daily Habits | Nails Quiz</title>
        <meta name="description" content="Master the science of nail health. Our 2026 guide covers daily routines, professional tool selection, and expert hydration tips for stronger, healthier nails." />
        <meta name="keywords" content="nail care routine, healthy nails, cuticle oil tips, glass nail file, manicure maintenance, stop nail biting, nail hydration" />
      </Helmet>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-emerald-50 to-white py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center mx-auto shadow-2xl rotate-12"
          >
            <Droplet className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-emerald-900 tracking-tight leading-none">The Science of Healthy Nails</h1>
          <p className="text-xl text-emerald-700 max-w-2xl mx-auto leading-relaxed">
            Beautiful nails are a byproduct of health. Discover the professional-grade routines used by top manicurists to maintain structural integrity and shine.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl py-16 space-y-24">
        {/* Routine Steps */}
        <section className="grid md:grid-cols-3 gap-8">
          {routineSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-xl relative group hover:scale-[1.02] transition-transform"
            >
              <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center mb-8 shadow-sm`}>
                <step.icon className="w-7 h-7" />
              </div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-black text-emerald-500 uppercase tracking-widest">{step.time} Commitment</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </section>

        {/* Pro Tools Section */}
        <section className="bg-emerald-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
          <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold">The Professional Toolkit</h2>
              <p className="text-emerald-100 text-lg">Using the wrong tools is the #1 cause of accidental nail damage. Here is what you actually need.</p>
              <div className="space-y-6">
                {tools.map((tool) => (
                  <div key={tool.name} className="flex gap-4 items-start">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <div>
                      <h4 className="font-bold text-white text-lg">{tool.name}</h4>
                      <p className="text-emerald-200/70 text-sm">{tool.benefit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 rounded-[2rem] p-10 border border-white/10 text-center space-y-6">
              <Heart className="w-16 h-16 text-rose-400 mx-auto" />
              <h3 className="text-2xl font-bold text-white">Your Habit-Based Routine</h3>
              <p className="text-emerald-100/60 text-sm leading-relaxed">
                Do you work with your hands? Do you wash them 20 times a day? Our quiz builds a care routine that fits into your actual lifestyle.
              </p>
              <Link to="/quiz">
                <Button className="w-full bg-emerald-500 hover:bg-emerald-400 text-white py-8 rounded-2xl font-black text-xl shadow-2xl transition-all">
                  Start My Habit Audit
                </Button>
              </Link>
            </div>
          </div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl"></div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-8 bg-gray-50 rounded-[3rem] p-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Nail Health & Care FAQ</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-gray-800">{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="text-emerald-500" /> : <ChevronDown className="text-gray-400" />}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-5"
                    >
                      <p className="text-gray-600 text-sm leading-relaxed mt-4">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Footer */}
        <div className="text-center py-12">
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Nails Quiz Care Methodology
          </p>
        </div>
      </div>
    </div>
  );
};

export default NailCare;
