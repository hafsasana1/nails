import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Briefcase, ShieldCheck, Check, Coffee, Star, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const OfficeNails = () => {
  const rules = [
    {
      title: 'The Neutral Palette',
      description: 'Stick to soft pinks, nudes, and warm beiges. These colors look professional, clean, and don\'t distract during meetings.',
      icon: Star
    },
    {
      title: 'Length Matters',
      description: 'Keep length practical for typing and day-to-day office tasks. Short to medium oval or square-round shapes are ideal.',
      icon: Coffee
    },
    {
      title: 'High Maintenance Shine',
      description: 'Even a simple clear coat should be chip-free. A well-maintained manicure signals attention to detail.',
      icon: ShieldCheck
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <Helmet>
        <title>Professional Office Nail Styles & Etiquette | Nails Quiz</title>
        <meta name="description" content="Master the art of professional manicure etiquette. Find the best nail colors, shapes, and maintenance tips for the office and corporate world." />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-slate-900 rounded-3xl flex items-center justify-center mx-auto shadow-2xl rotate-6">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">The Professional Polish</h1>
            <p className="text-xl text-slate-600">Manicure Etiquette for the Modern Corporate World</p>
          </div>

          <section className="bg-white rounded-3xl p-10 shadow-sm border border-slate-200">
            <div className="grid md:grid-cols-3 gap-10">
              {rules.map((rule) => (
                <div key={rule.title} className="space-y-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-900">
                    <rule.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{rule.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{rule.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">Top Office Shades</h2>
              <div className="space-y-3">
                {[
                  { name: 'Ballet Slipper Pink', hex: '#F6E6E8' },
                  { name: 'Soft Taupe', hex: '#A89E94' },
                  { name: 'Sheer Vanilla', hex: '#F3E5AB' },
                  { name: 'Cloudy White', hex: '#F2F3F4' }
                ].map((color) => (
                  <div key={color.name} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
                    <div className="w-8 h-8 rounded-full shadow-inner" style={{ backgroundColor: color.hex }}></div>
                    <span className="text-sm font-bold text-slate-700">{color.name}</span>
                    <Check className="ml-auto w-4 h-4 text-emerald-500" />
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col justify-center space-y-6">
              <MessageSquare className="w-10 h-10 text-slate-400" />
              <h3 className="text-2xl font-bold">Interview Ready?</h3>
              <p className="text-slate-400 leading-relaxed">
                First impressions are everything. We can help you pick a nail style that projects confidence and professionalism for your next big opportunity.
              </p>
              <Link to="/quiz">
                <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 py-6 rounded-xl font-bold">
                  Perfect My Office Style
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OfficeNails;
