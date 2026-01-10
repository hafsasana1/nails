import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Shield, Activity, Droplets, Ban, Check, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const WeakNails = () => {
  const solutions = [
    {
      title: 'Nutritional Support',
      icon: Activity,
      description: 'Strengthening starts from within. Biotin, Zinc, and iron-rich foods are essential for building the keratin structure of your nails.',
      tips: ['Increase leafy greens', 'Consider Biotin supplements', 'Stay hydrated']
    },
    {
      title: 'Topical Strengthening',
      icon: FlaskConical,
      description: 'Using hardeners and strengthening treatments can provide an immediate physical barrier while your natural nails recover.',
      tips: ['Formaldehyde-free hardeners', 'Protein-rich base coats', 'Avoid harsh removers']
    },
    {
      title: 'Moisture Lock',
      icon: Droplets,
      description: 'Brittle nails often lack oil and moisture. Daily cuticle oil application is the single most effective way to prevent peeling.',
      tips: ['Jojoba oil based treatments', 'Wear gloves for chores', 'Nightly hand masks']
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <Helmet>
        <title>How to Strengthen Weak & Brittle Nails | Nails Quiz</title>
        <meta name="description" content="Comprehensive guide to fixing weak, peeling, and brittle nails. Learn expert tips on nutrition, topical treatments, and daily habits for stronger nails." />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-amber-200">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Reviving Weak Nails</h1>
            <p className="text-xl text-slate-600 italic">"Strength is the foundation of beauty."</p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">The Recovery Protocol</h2>
              <p className="text-slate-600 mb-8 text-lg">
                Weak nails can be caused by anything from over-exposure to chemicals to nutritional deficiencies. At <strong>Nails Quiz</strong>, we help identify your "Nail Type" so you can choose the treatment that actually works.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                {solutions.map((sol) => (
                  <div key={sol.title} className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-100 rounded-lg">
                        <sol.icon className="w-5 h-5 text-amber-600" />
                      </div>
                      <h3 className="font-bold text-slate-900">{sol.title}</h3>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">{sol.description}</p>
                    <ul className="space-y-2">
                      {sol.tips.map((tip) => (
                        <li key={tip} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <Check className="w-3 h-3 text-emerald-500" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-rose-50 rounded-3xl p-8 border border-rose-100">
            <h3 className="text-xl font-bold text-rose-900 mb-6 flex items-center gap-2">
              <Ban className="w-6 h-6" />
              What to Avoid
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'Using nails as tools (opening cans, etc)',
                'Acetone-heavy nail polish removers',
                'Soaking hands in hot soapy water without gloves',
                'Picking or peeling off gel/acrylic enhancements'
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-rose-200">
                  <div className="w-2 h-2 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <section className="text-center py-8">
            <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
              Ready to stop the peeling and start the strengthening? Our quiz will give you a personalized care routine based on your current nail health.
            </p>
            <Link to="/quiz">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-10 py-7 rounded-2xl shadow-xl">
                Get My Strength Plan
              </Button>
            </Link>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default WeakNails;
