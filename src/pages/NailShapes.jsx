import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Scissors, CheckCircle, ArrowRight, Sparkles, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NailShapes = () => {
  const shapes = [
    {
      name: 'Oval',
      description: 'The most classic and versatile shape. Oval nails are rounded at the tip, mirroring the curve of the cuticle. They create a natural, elegant look that elongates the fingers.',
      bestFor: 'Short to medium length fingers, wide nail beds.',
      pros: ['Universal appeal', 'Durability', 'Low maintenance']
    },
    {
      name: 'Almond',
      description: 'Tapered on the sides with a slim, rounded tip, resembling the shape of an almond. This sophisticated shape is the gold standard for creating the illusion of long, slender fingers.',
      bestFor: 'Medium to long length nails, narrow nail beds.',
      pros: ['Maximum elongation', 'Fashion-forward', 'Slimming effect']
    },
    {
      name: 'Coffin / Ballerina',
      description: 'Long and tapered like a stiletto but with a flat, squared-off tip. This dramatic shape is named for its resemblance to a coffin or a ballerina shoe.',
      bestFor: 'Long, strong nails (usually extensions like acrylic or gel).',
      pros: ['Trendy and bold', 'Great canvas for nail art', 'Modern aesthetic']
    },
    {
      name: 'Square',
      description: 'Straight sides with a completely flat tip. A popular choice for French manicures, square nails provide a clean, modern look with maximum surface area.',
      bestFor: 'Long fingers, narrow nail beds.',
      pros: ['Structural strength', 'Classic look', 'Easy to file']
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12">
      <Helmet>
        <title>Nail Shapes Guide: Oval, Almond, Coffin & More | Nails Quiz</title>
        <meta name="description" content="Explore the ultimate guide to nail shapes. Learn about Oval, Almond, Coffin, and Square shapes to find the perfect look for your fingers and lifestyle." />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-400 rounded-full flex items-center justify-center mx-auto">
              <Scissors className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Expert Guide to Nail Shapes</h1>
            <p className="text-xl text-gray-600">Discover the perfect architecture for your manicure</p>
          </div>

          <section className="prose prose-pink max-w-none text-gray-700 leading-relaxed">
            <p className="text-lg">
              Choosing the right nail shape is just as important as choosing the right color. The shape of your nails can completely transform the appearance of your hands, making fingers look longer, slimmer, or more modern. At <strong>Nails Quiz</strong>, we analyze your hand anatomy to recommend the shape that highlights your natural beauty.
            </p>
          </section>

          <div className="grid gap-8">
            {shapes.map((shape, index) => (
              <motion.div
                key={shape.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-pink-200 transition-colors shadow-sm"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-pink-500" />
                      {shape.name}
                    </h2>
                    <p className="text-gray-600">{shape.description}</p>
                    <div className="bg-white rounded-xl p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-1.5">
                        <Info className="w-4 h-4 text-purple-500" />
                        Best For:
                      </p>
                      <p className="text-sm text-gray-600">{shape.bestFor}</p>
                    </div>
                  </div>
                  <div className="md:w-1/3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Key Benefits</h3>
                    <ul className="space-y-2">
                      {shape.pros.map((pro) => (
                        <li key={pro} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <section className="bg-gradient-to-r from-pink-500 to-purple-400 rounded-3xl p-10 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Unsure which one is yours?</h2>
            <p className="mb-8 opacity-90 max-w-lg mx-auto">
              Our AI-powered quiz considers your finger length, nail bed width, and daily activity level to suggest the perfect shape for you.
            </p>
            <Link to="/quiz">
              <Button size="lg" className="bg-white text-pink-600 hover:bg-gray-100 font-bold px-8">
                Take the Nail Quiz
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default NailShapes;
