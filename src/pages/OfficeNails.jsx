import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ShieldCheck, Check, Coffee, Star, MessageSquare, ChevronDown, ChevronUp, Lock, MousePointer2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const OfficeNails = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const rules = [
    {
      title: 'The Sophisticated Palette',
      description: 'Stick to soft pinks, warm taupes, and "expensive" nudes. These shades project authority and meticulousness without distracting during high-level presentations.',
      icon: Star,
      keywords: 'professional nail colors, office manicure, corporate style'
    },
    {
      title: 'The Efficiency Length',
      description: 'Length should never interfere with typing or technology use. A medium oval or a clean-cut "Squoval" is the hallmark of a high-performing professional.',
      icon: Coffee,
      keywords: 'typing friendly nails, short professional nails'
    },
    {
      title: 'The Quality Signal',
      description: 'Maintenance is more important than color. A chipped bright red is less professional than a perfectly maintained clear coat. High-gloss finishes signal attention to detail.',
      icon: ShieldCheck,
      keywords: 'manicure etiquette, work nail care'
    }
  ];

  const shades = [
    { name: 'Executive Pink', hex: '#F6E6E8', role: 'Classic & Feminine' },
    { name: 'Boardroom Taupe', hex: '#A89E94', role: 'Authoritative & Modern' },
    { name: 'Vanilla Quartz', hex: '#F3E5AB', role: 'Bright & Approachable' },
    { name: 'Storm Grey', hex: '#D1D1D1', role: 'Edgy yet Professional' }
  ];

  const faqs = [
    {
      question: "Are long nails considered unprofessional in corporate settings?",
      answer: "Generally, extreme length (over 1cm beyond the fingertip) can be seen as less professional in conservative fields like Law or Finance. However, in creative industries, length is rarely an issue as long as it's well-maintained."
    },
    {
      question: "Can I wear bright red to a job interview?",
      answer: "A classic, blue-based red is considered a 'power color' and can be very professional. However, for a first interview, a neutral nude is the safer choice to ensure the focus remains entirely on your credentials."
    },
    {
      question: "What is the best nail shape for typing all day?",
      answer: "Squoval or Round shapes are the best for heavy keyboard users. They don't have sharp corners that can get caught between keys and are less likely to experience structural stress from constant impact."
    },
    {
      question: "How do I handle a chip during the workday?",
      answer: "Always keep a 'Work Emergency Kit' in your desk—a matching polish or a clear top coat to seal the chip until you can get to a salon. A well-groomed professional never leaves a chip exposed for long."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <Helmet>
        <title>Professional Office Nail Guide 2026: Styles & Etiquette | Nails Quiz</title>
        <meta name="description" content="Elevate your professional image. Our 2026 guide to office nails covers the best corporate-safe colors, functional shapes, and manicure etiquette for the modern workplace." />
        <meta name="keywords" content="office nails, professional manicure, work nail etiquette, corporate nail colors, typing friendly nail shapes, interview nails" />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-slate-900 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-slate-300">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter">The Professional Polish</h1>
            <p className="text-xl text-slate-600">Style signals for the boardroom and beyond</p>
          </div>

          {/* Core Etiquette */}
          <section className="bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-slate-200 relative overflow-hidden">
            <div className="relative z-10 grid md:grid-cols-3 gap-12">
              {rules.map((rule) => (
                <div key={rule.title} className="space-y-6">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 border border-slate-100">
                    <rule.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900 leading-tight">{rule.title}</h3>
                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{rule.keywords}</span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{rule.description}</p>
                </div>
              ))}
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
              <Lock size={200} />
            </div>
          </section>

          {/* Shades & Interaction */}
          <div className="grid md:grid-cols-2 gap-12 items-stretch">
            <div className="bg-white rounded-[3rem] p-10 border border-slate-200 space-y-8 shadow-lg">
              <h2 className="text-3xl font-bold text-slate-900">The Executive Palette</h2>
              <div className="space-y-4">
                {shades.map((color) => (
                  <div key={color.name} className="group flex items-center gap-5 p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all cursor-default">
                    <div className="w-12 h-12 rounded-full shadow-inner border-2 border-white group-hover:scale-110 transition-transform" style={{ backgroundColor: color.hex }}></div>
                    <div>
                      <span className="text-sm font-black text-slate-800 block">{color.name}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{color.role}</span>
                    </div>
                    <Check className="ml-auto w-5 h-5 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-slate-900 rounded-[3rem] p-10 text-white flex flex-col justify-between space-y-8 relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                  <MousePointer2 className="w-7 h-7 text-slate-400" />
                </div>
                <h3 className="text-3xl font-bold leading-tight">Project Confidence</h3>
                <p className="text-slate-400 leading-relaxed">
                  Your nails are often the most visible part of your body during meetings and handshakes. Make sure they say "detail-oriented" and "professional."
                </p>
              </div>
              <Link to="/quiz" className="relative z-10">
                <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 py-8 rounded-[1.5rem] font-black text-lg transition-all hover:scale-[1.02]">
                  Get My Office Style Profile
                </Button>
              </Link>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors"></div>
            </div>
          </div>

          {/* FAQ Section */}
          <section className="space-y-8 bg-white rounded-[3rem] p-12 border border-slate-200">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-8">Corporate Manicure FAQ</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-100 transition-colors"
                  >
                    <span className="font-bold text-slate-800">{faq.question}</span>
                    {openFaq === index ? <ChevronUp className="text-slate-900" /> : <ChevronDown className="text-slate-400" />}
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-5"
                      >
                        <p className="text-slate-600 text-sm leading-relaxed mt-4">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Branding */}
          <div className="text-center opacity-20 py-8">
            <span className="font-black tracking-widest text-xs uppercase">The Nails Quiz Professional Standard</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OfficeNails;
