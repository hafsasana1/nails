import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Activity, Droplets, Ban, Check, FlaskConical, ChevronDown, ChevronUp, Zap, Sparkles, HeartPulse } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const WeakNails = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const solutions = [
    {
      title: 'Nutritional Support & Keratin Building',
      icon: Activity,
      description: 'Strengthening starts from the root. Biotin, Zinc, and iron-rich foods are essential for building the dense keratin structure your nails need to resist peeling.',
      tips: ['Eat more leafy greens', 'Consider high-quality Biotin', 'Increase protein intake', 'Stay properly hydrated'],
      keywords: 'nail nutrition, biotin for nails, keratin strength'
    },
    {
      title: 'Topical Strengthening & Protective Barriers',
      icon: FlaskConical,
      description: 'Using hardeners and strengthening treatments provides an immediate physical barrier. Look for formaldehyde-free formulas that bond with the nail fibers.',
      tips: ['Formaldehyde-free hardeners', 'Protein-rich base coats', 'Oxygen-permeable polish', 'Avoid harsh acetone'],
      keywords: 'nail hardener, protein base coat, protective manicure'
    },
    {
      title: 'Deep Moisture Lock & Oil Therapy',
      icon: Droplets,
      description: 'Brittle nails often lack essential lipids. Daily application of Jojoba-based cuticle oil is the single most effective habit to prevent vertical splitting.',
      tips: ['Jojoba oil daily', 'Wear gloves for chores', 'Nightly hand masks', 'Avoid hot water soaks'],
      keywords: 'brittle nail cure, cuticle oil benefits, nail hydration'
    }
  ];

  const categories = [
    { title: 'Peeling Nails', content: 'Often caused by moisture loss or trauma. Requires sealing the edges with a glass file and moisture therapy.' },
    { title: 'Vertical Ridges', content: 'Usually a sign of aging or nutrient absorption issues. Buffing should be minimal; hydration is key.' },
    { title: 'Soft/Bendy Nails', content: 'Often genetic or due to over-exposure to water. Requires structural strengthening treatments.' }
  ];

  const faqs = [
    {
      question: "Can I wear gel polish if my nails are weak?",
      answer: "Yes, but with caution. A 'Builder Gel' (BIAB) overlay can actually provide much-needed support to weak nails, helping them grow. However, professional removal is non-negotiable to avoid further damage."
    },
    {
      question: "How long does it take to repair damaged nails?",
      answer: "It takes about 3-6 months for a fingernail to grow from the cuticle to the tip. You should expect to see significant improvement within 12 weeks of a dedicated recovery routine."
    },
    {
      question: "Are nail hardeners actually good for your nails?",
      answer: "Some hardeners make nails *too* hard, making them prone to snapping. Look for 'strengtheners' that maintain flexibility while reinforcing the nail structure."
    },
    {
      question: "Does taking Biotin really work for nail growth?",
      answer: "Scientific studies suggest Biotin can increase nail thickness and reduce splitting in individuals with clinical deficiencies. It is a long-term play, requiring consistent intake for at least 3 months."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <Helmet>
        <title>Weak & Brittle Nail Repair Guide 2026 | Nails Quiz</title>
        <meta name="description" content="Stop nail peeling and breakage. Our 2026 guide offers expert solutions for weak nails, including nutritional advice, topical treatments, and daily habits." />
        <meta name="keywords" content="weak nails, brittle nails, nail strengthening, stop nail peeling, repair damaged nails, biotin for nails, cuticle oil, builder gel" />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-amber-200">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">The Nail Recovery Protocol</h1>
            <p className="text-xl text-slate-600">Transforming brittle to beautiful</p>
          </div>

          {/* Quick Stats/Info */}
          <section className="grid md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div key={cat.title} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
                <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
                  <HeartPulse className="w-4 h-4 text-rose-500" />
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{cat.content}</p>
              </div>
            ))}
          </section>

          {/* Main Content Card */}
          <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl relative overflow-hidden">
            <div className="relative z-10 space-y-12">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-slate-900">Proven Restoration Strategies</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Damaged nails are often a symptom of external stressors or internal imbalances. Our holistic approach covers everything from the molecules in your diet to the chemicals in your cleaning supplies.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {solutions.map((sol) => (
                  <div key={sol.title} className="space-y-6 group">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-amber-50 rounded-2xl group-hover:bg-amber-100 transition-colors">
                        <sol.icon className="w-6 h-6 text-amber-600" />
                      </div>
                      <h3 className="font-bold text-slate-900 leading-tight">{sol.title}</h3>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">{sol.description}</p>
                    <ul className="space-y-3">
                      {sol.tips.map((tip) => (
                        <li key={tip} className="flex items-center gap-2 text-[11px] font-bold text-slate-700 uppercase tracking-tight">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
              <Shield size={300} />
            </div>
          </div>

          {/* Red Alert Section */}
          <div className="bg-rose-50 rounded-[2.5rem] p-10 border border-rose-100">
            <h3 className="text-2xl font-bold text-rose-900 mb-8 flex items-center gap-3">
              <Ban className="w-8 h-8 text-rose-500" />
              Restoration Redlines: What to Avoid
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                'Using nails as tools for opening cans or boxes',
                'Soaking hands in detergents without protective gloves',
                'Picking off gel or acrylic enhancements manually',
                'Filing nails while they are wet (after a shower)',
                'Ignoring vertical ridges or discoloration'
              ].map((item) => (
                <div key={item} className="flex items-start gap-4 bg-white/80 p-5 rounded-2xl border border-rose-200 shadow-sm">
                  <Zap className="w-5 h-5 text-rose-400 mt-0.5 shrink-0" />
                  <span className="text-sm font-medium text-slate-700 leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <section className="space-y-8 bg-slate-100 rounded-[3rem] p-12">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-8">Strength & Care FAQ</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-bold text-slate-800">{faq.question}</span>
                    {openFaq === index ? <ChevronUp className="text-amber-500" /> : <ChevronDown className="text-slate-400" />}
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-5 border-t border-slate-50"
                      >
                        <p className="text-slate-600 text-sm leading-relaxed mt-4">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section className="bg-slate-900 rounded-[3rem] p-16 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="relative z-10 space-y-8">
              <div className="w-20 h-20 bg-amber-500/20 rounded-3xl flex items-center justify-center mx-auto">
                <Sparkles className="w-10 h-10 text-amber-400" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black">Build Unbreakable Nails</h2>
              <p className="text-slate-400 max-w-xl mx-auto text-xl leading-relaxed">
                Weakness is temporary. Our tailored recovery plans provide the exact nutrients and products your unique nail chemistry needs.
              </p>
              <Link to="/quiz">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-black px-12 py-8 rounded-2xl text-xl shadow-xl transition-all hover:scale-105">
                  Get My Restoration Plan
                </Button>
              </Link>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-amber-500/10 to-transparent pointer-events-none"></div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default WeakNails;
