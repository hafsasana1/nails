import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Scissors, CheckCircle, ArrowRight, Sparkles, Info, ChevronDown, ChevronUp, Fingerprint, Ruler, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NailShapes = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const shapes = [
    {
      name: 'Oval',
      description: 'The most classic and versatile shape. Oval nails are rounded at the tip, mirroring the curve of the cuticle. They create a natural, elegant look that elongates the fingers.',
      bestFor: 'Short to medium length fingers, wide nail beds.',
      pros: ['Universal appeal', 'Durability', 'Low maintenance'],
      keywords: 'classic nail shapes, oval manicure, natural nails'
    },
    {
      name: 'Almond',
      description: 'Tapered on the sides with a slim, rounded tip, resembling the shape of an almond. This sophisticated shape is the gold standard for creating the illusion of long, slender fingers.',
      bestFor: 'Medium to long length nails, narrow nail beds.',
      pros: ['Maximum elongation', 'Fashion-forward', 'Slimming effect'],
      keywords: 'almond nails, slender finger look, sophisticated nail shapes'
    },
    {
      name: 'Coffin / Ballerina',
      description: 'Long and tapered like a stiletto but with a flat, squared-off tip. This dramatic shape is named for its resemblance to a coffin or a ballerina shoe.',
      bestFor: 'Long, strong nails (usually extensions like acrylic or gel).',
      pros: ['Trendy and bold', 'Great canvas for nail art', 'Modern aesthetic'],
      keywords: 'coffin nails, ballerina nails, long nail extensions'
    },
    {
      name: 'Square',
      description: 'Straight sides with a completely flat tip. A popular choice for French manicures, square nails provide a clean, modern look with maximum surface area.',
      bestFor: 'Long fingers, narrow nail beds.',
      pros: ['Structural strength', 'Classic look', 'Easy to file'],
      keywords: 'square nails, french manicure shape, clean nail look'
    },
    {
      name: 'Squoval',
      description: 'A hybrid of square and oval. It features the straight sides of a square nail but with softened, rounded corners. It is the most durable shape for active lifestyles.',
      bestFor: 'Active hands, all finger types.',
      pros: ['Most durable', 'Natural appearance', 'Suits everyone'],
      keywords: 'squoval nails, durable nail shapes, active lifestyle nails'
    },
    {
      name: 'Stiletto',
      description: 'Dramatically pointed and long. Not for the faint of heart, this shape requires significant length and usually professional enhancements to maintain strength.',
      bestFor: 'Theatrical looks, bold fashion statements.',
      pros: ['Extremely bold', 'High fashion impact', 'Artistic canvas'],
      keywords: 'stiletto nails, pointed nails, dramatic nail art'
    }
  ];

  const factors = [
    {
      title: 'Finger Length',
      icon: Ruler,
      description: 'Shorter fingers often benefit from rounded or tapered shapes like Oval and Almond to add visual length.'
    },
    {
      title: 'Nail Bed Width',
      icon: Fingerprint,
      description: 'Wide nail beds look best with Oval or Almond shapes, while narrow beds can pull off Square and Coffin shapes effortlessly.'
    },
    {
      title: 'Lifestyle Activity',
      icon: Activity,
      description: 'High-activity lifestyles should stick to Squoval or shorter Oval shapes to minimize the risk of breakage.'
    }
  ];

  const faqs = [
    {
      question: "Which nail shape is the strongest?",
      answer: "The Squoval shape is widely considered the strongest because it combines the structural integrity of square sides with rounded corners that are less likely to snag or chip."
    },
    {
      question: "Can I achieve an Almond shape on natural nails?",
      answer: "Yes, but you need a moderate amount of free edge (length) to create the taper. If your natural nails are very short, you may need extensions to achieve a true almond look."
    },
    {
      question: "Do certain shapes make fingers look thinner?",
      answer: "Absolutely. Tapered shapes like Almond and Stiletto create a vertical line that draws the eye upward, making fingers appear significantly longer and thinner."
    },
    {
      question: "How often should I file my nails to maintain their shape?",
      answer: "A light touch-up once a week is usually sufficient to maintain the crisp edges of your chosen shape and prevent accidental snags."
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12">
      <Helmet>
        <title>Nail Shapes Guide 2026: Almond, Coffin, Oval & More | Nails Quiz</title>
        <meta name="description" content="Discover the best nail shape for your hands. Our 2026 guide covers Oval, Almond, Coffin, Stiletto, and Squoval shapes with expert advice on finger elongation." />
        <meta name="keywords" content="nail shapes, almond nails, coffin nails, stiletto nails, squoval nails, oval nails, finger elongation, manicure architecture" />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-400 rounded-full flex items-center justify-center mx-auto shadow-xl">
              <Scissors className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight">The Architecture of Nails</h1>
            <p className="text-xl text-gray-600">Finding the perfect silhouette for your hands</p>
          </div>

          {/* Intro */}
          <section className="prose prose-pink max-w-none text-gray-700 leading-relaxed text-center">
            <p className="text-lg max-w-2xl mx-auto">
              The geometry of your manicure is the foundation of your style. A well-chosen shape can elongate your hands, project professional confidence, or serve as a bold fashion statement.
            </p>
          </section>

          {/* Selection Factors */}
          <div className="grid md:grid-cols-3 gap-6">
            {factors.map((factor) => (
              <div key={factor.title} className="bg-pink-50 rounded-2xl p-6 border border-pink-100 text-center space-y-3">
                <factor.icon className="w-8 h-8 text-pink-500 mx-auto" />
                <h3 className="font-bold text-gray-900">{factor.title}</h3>
                <p className="text-sm text-gray-600">{factor.description}</p>
              </div>
            ))}
          </div>

          {/* Shapes Grid */}
          <div className="grid gap-8">
            {shapes.map((shape, index) => (
              <motion.div
                key={shape.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 border border-gray-100 hover:border-pink-200 transition-all shadow-lg hover:shadow-xl group"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-pink-500" />
                        {shape.name}
                      </h2>
                      <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{shape.keywords}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{shape.description}</p>
                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                      <p className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-1.5">
                        <Info className="w-4 h-4 text-purple-500" />
                        Ideal For:
                      </p>
                      <p className="text-sm text-gray-600">{shape.bestFor}</p>
                    </div>
                  </div>
                  <div className="md:w-1/3 bg-pink-50/50 rounded-2xl p-6 border border-pink-100">
                    <h3 className="text-xs font-black uppercase tracking-widest text-pink-400 mb-4 text-center">Style Benefits</h3>
                    <ul className="space-y-3">
                      {shape.pros.map((pro) => (
                        <li key={pro} className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <section className="space-y-8 bg-gray-50 rounded-[3rem] p-12">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Nail Shape FAQ</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-gray-800">{faq.question}</span>
                    {openFaq === index ? <ChevronUp className="text-pink-500" /> : <ChevronDown className="text-gray-400" />}
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-4"
                      >
                        <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] p-12 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl font-bold">What is your perfect match?</h2>
              <p className="mb-8 opacity-80 max-w-lg mx-auto text-lg">
                Stop guessing and start glowing. Our AI-driven analysis takes the guesswork out of your next salon visit.
              </p>
              <Link to="/quiz">
                <Button size="lg" className="bg-pink-500 hover:bg-pink-400 text-white font-black px-12 py-8 rounded-full text-xl shadow-xl transition-all hover:scale-105">
                  Analyze My Hands Now
                  <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
              </Link>
            </div>
            <div className="absolute top-0 left-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -ml-32 -mt-32"></div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default NailShapes;
