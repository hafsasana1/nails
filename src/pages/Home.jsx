import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  Search, 
  Fingerprint, 
  Calendar, 
  Wand2,
  ChevronDown,
  FlaskConical,
  UserCheck,
  Lock,
  Scissors,
  Layers,
  Palette,
  TrendingUp,
  Shield,
  Droplet,
  Briefcase,
  PartyPopper,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Nails Quiz - Find Your Perfect Nail Style",
        "alternateName": "Free Nail Style Quiz",
        "applicationCategory": "LifestyleApplication",
        "applicationSubCategory": "Beauty & Personal Care",
        "operatingSystem": "Web Browser",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "description": "Free nail quiz that helps you discover your perfect nail shape, type, colors, and designs based on your finger length, nail bed width, skin tone, and style preferences.",
        "featureList": [
          "Personalized nail shape recommendations",
          "Nail type suggestions (natural, gel, acrylic)",
          "Custom color palette for your skin tone",
          "Curated nail design ideas",
          "Occasion-specific tips",
          "Nail care routine guidance",
          "Style preference matching"
        ],
        "author": {
          "@type": "Organization",
          "name": "NailsQuiz.com",
          "url": "https://nailsquiz.com"
        }
      },
      {
        "@type": "HowTo",
        "name": "How the Nail Quiz Works",
        "description": "Discover your perfect nail style in 4 simple steps",
        "totalTime": "PT2M",
        "step": [
          {
            "@type": "HowToStep",
            "url": "https://nailsquiz.com/#step1",
            "name": "Answer Questions",
            "itemListElement": {
              "@type": "HowToDirection",
              "text": "Answer 8 quick questions about your nail preferences, finger length, nail bed width, skin tone, and style."
            }
          },
          {
            "@type": "HowToStep",
            "url": "https://nailsquiz.com/#step2",
            "name": "Get Matched",
            "itemListElement": {
              "@type": "HowToDirection",
              "text": "Our expert system analyzes your answers to match you with the perfect nail shape and type."
            }
          },
          {
            "@type": "HowToStep",
            "url": "https://nailsquiz.com/#step3",
            "name": "Discover Designs",
            "itemListElement": {
              "@type": "HowToDirection",
              "text": "Receive personalized nail design ideas, color recommendations, and care tips."
            }
          },
          {
            "@type": "HowToStep",
            "url": "https://nailsquiz.com/#step4",
            "name": "Save & Share",
            "itemListElement": {
              "@type": "HowToDirection",
              "text": "Save your results and share your perfect nail style with friends or your nail technician."
            }
          }
        ]
      }
    ]
  };

  const workflowSteps = [
    {
      icon: Search,
      title: 'Answer Quick Questions',
      description: 'Tell us about your nail preferences, finger length, nail bed width, and skin tone.'
    },
    {
      icon: Fingerprint,
      title: 'Get Matched',
      description: 'Our expert system analyzes your unique features to find your perfect nail match.'
    },
    {
      icon: Wand2,
      title: 'Discover Your Style',
      description: 'Receive personalized nail shape, type, color, and design recommendations.'
    },
    {
      icon: Calendar,
      title: 'Save & Share',
      description: 'Get your complete nail guide with care tips you can share with your nail tech.'
    }
  ];

  const targetAudiences = [
    { icon: Scissors, title: 'Nail Shapes', subtitle: 'Oval, Almond, Coffin', link: '/quiz', color: 'from-purple-500 to-violet-600', bgColor: 'bg-purple-50', textColor: 'text-purple-600' },
    { icon: Layers, title: 'Nail Types', subtitle: 'Natural, Gel, Acrylic', link: '/quiz', color: 'from-teal-500 to-cyan-600', bgColor: 'bg-teal-50', textColor: 'text-teal-600' },
    { icon: Palette, title: 'Color Matching', subtitle: 'For Your Skin Tone', link: '/quiz', color: 'from-blue-500 to-indigo-600', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { icon: TrendingUp, title: 'Nail Designs', subtitle: 'Trending Styles', link: '/quiz', color: 'from-pink-500 to-rose-600', bgColor: 'bg-pink-50', textColor: 'text-pink-600' },
    { icon: Shield, title: 'Weak Nails', subtitle: 'Strength & Care', link: '/quiz', color: 'from-amber-500 to-orange-600', bgColor: 'bg-amber-50', textColor: 'text-amber-600' },
    { icon: Droplet, title: 'Nail Care', subtitle: 'Tips & Routines', link: '/quiz', color: 'from-emerald-500 to-green-600', bgColor: 'bg-emerald-50', textColor: 'text-emerald-600' },
    { icon: Briefcase, title: 'Office Nails', subtitle: 'Professional Styles', link: '/quiz', color: 'from-slate-500 to-gray-600', bgColor: 'bg-slate-50', textColor: 'text-slate-600' },
    { icon: PartyPopper, title: 'Special Occasions', subtitle: 'Wedding & Party', link: '/quiz', color: 'from-yellow-500 to-amber-600', bgColor: 'bg-yellow-50', textColor: 'text-yellow-600' }
  ];

  const features = [
    'Personalized nail shape recommendations',
    'Custom color palette',
    'Curated design ideas',
    'Occasion-specific tips',
    'Nail care guidance',
    'Instant results'
  ];

  const faqs = [
    {
      q: "Is this nail quiz really free?",
      a: "Yes, our nail quiz is 100% free to use. There are no hidden fees, subscriptions, or signup requirements. Simply take our quick 8-question quiz, and you'll receive complete personalized nail recommendations instantly. We believe everyone deserves access to expert nail styling advice."
    },
    {
      q: "How do I know which nail shape suits me best?",
      a: "The best nail shape depends on your finger length and nail bed width. Short fingers look best with oval or almond shapes that create the illusion of length. Long fingers can pull off dramatic shapes like coffin or stiletto. Wide nail beds benefit from oval shapes, while narrow beds suit coffin or stiletto styles. Our quiz analyzes these factors to recommend your perfect match."
    },
    {
      q: "What's the difference between gel and acrylic nails?",
      a: "Gel nails are lighter, more flexible, and cure under UV light. They look more natural and are easier to remove. Acrylic nails are stronger, more durable, and better for very long lengths. They're applied with liquid and powder and air-dry. Gel is great for natural looks and shorter lengths, while acrylic works well for dramatic, long-lasting styles."
    },
    {
      q: "How do I choose nail colors for my skin tone?",
      a: "Fair skin tones look beautiful with soft pinks, nudes, and pastels. Medium skin tones shine in rose, red, and warm neutrals. Deep skin tones pop with bold reds, pure white, and jewel tones. Our quiz considers your skin tone to recommend a personalized color palette that will make your hands look stunning."
    },
    {
      q: "Can I use these recommendations at a nail salon?",
      a: "Absolutely! Your quiz results are perfect to share with your nail technician. Show them your recommended nail shape, type, and design ideas. Most nail techs appreciate when clients come prepared with clear preferences. You can save or screenshot your results to bring to your next appointment."
    },
    {
      q: "How often should I get my nails done?",
      a: "It depends on the nail type you choose. Natural polish lasts 5-7 days. Gel polish lasts 2-3 weeks. Acrylic or gel extensions need fills every 2-3 weeks. Dip powder can last 3-4 weeks. Our quiz considers your maintenance preference to recommend the best nail type for your lifestyle."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Nail Quiz - Find Your Perfect Nail Style | NailsQuiz.com</title>
        <meta name="title" content="Nail Quiz - Find Your Perfect Nail Style | NailsQuiz.com" />
        <meta name="description" content="Take our free nail quiz to discover your perfect nail shape, type, colors, and designs. Get personalized recommendations based on your unique features and style." />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href="https://nailsquiz.com/" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://nailsquiz.com/" />
        <meta property="og:title" content="Nail Quiz - Find Your Perfect Nail Style | NailsQuiz.com" />
        <meta property="og:description" content="Take our free nail quiz to discover your perfect nail shape, type, colors, and designs. Get personalized recommendations based on your unique features and style." />
        <meta property="og:site_name" content="NailsQuiz.com" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nail Quiz - Find Your Perfect Nail Style | NailsQuiz.com" />
        <meta name="twitter:description" content="Take our free nail quiz to discover your perfect nail shape, type, colors, and designs. Get personalized recommendations based on your unique features and style." />
        
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-white py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="inline-block">
                  <span className="px-2.5 py-0.5 bg-pink-100 text-pink-700 rounded-full text-[10px] font-semibold">
                    ✨ Expert Nail Matching
                  </span>
                </div>
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
                  Nail Quiz{' '}
                  <span className="bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
                    – Find Your Perfect Nail Shape, Type & Colors
                  </span>
                </h1>
                <p className="text-sm text-gray-600 hero-description leading-relaxed">
                  Discover your ideal nail style in under 2 minutes. Our expert quiz analyzes your finger length, nail bed width, skin tone, and style preferences to recommend the perfect nail shape, type, colors, and designs just for you.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quiz">
                    <Button size="sm" className="bg-gradient-to-r from-pink-500 to-purple-400 hover:from-pink-600 hover:to-purple-500 text-white font-medium text-xs px-4 py-1.5 group">
                      Take the Nail Quiz
                      <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/about">
                    <Button size="sm" variant="outline" className="border border-pink-500 text-pink-600 hover:bg-pink-50 font-medium text-xs px-4 py-1.5">
                      How It Works
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center gap-5 pt-2">
                  <div className="text-center">
                    <p className="text-lg font-bold text-pink-500">100%</p>
                    <p className="text-[10px] text-gray-600">Free to Use</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-purple-400">4.9★</p>
                    <p className="text-[10px] text-gray-600">User Rating</p>
                  </div>
                </div>
                
                {/* Trust Signals */}
                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-gray-200">
                  <div className="flex items-center gap-1 text-gray-600">
                    <FlaskConical className="w-3.5 h-3.5 text-pink-500" />
                    <span className="text-[10px] font-medium">Science-Based</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <UserCheck className="w-3.5 h-3.5 text-pink-500" />
                    <span className="text-[10px] font-medium">Best Practices</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Lock className="w-3.5 h-3.5 text-pink-500" />
                    <span className="text-[10px] font-medium">No Signup</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <motion.div 
                  className="relative z-10"
                  animate={{ 
                    y: [0, -10, 0],
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <motion.img 
                    alt="Beautiful nail designs and manicure styles showcase" 
                    className="w-full h-auto object-contain max-h-[500px] drop-shadow-2xl" 
                    src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80" 
                    loading="lazy"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
                <motion.div 
                  className="absolute -top-6 -right-6 w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-50 -z-10"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.3, 0.5]
                  }}
                  transition={{ 
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div 
                  className="absolute -bottom-6 -left-6 w-72 h-72 bg-yellow-200 rounded-full blur-3xl opacity-50 -z-10"
                  animate={{ 
                    scale: [1, 1.15, 1],
                    opacity: [0.5, 0.35, 0.5]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* What the Tool Does Section */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-6"
            >
              <span className="inline-block px-2.5 py-0.5 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 rounded-full text-[10px] font-semibold mb-2">
                How It Works
              </span>
              <h2 className="text-lg md:text-xl font-bold mb-2">
                <span className="bg-gradient-to-r from-gray-900 via-pink-800 to-gray-900 bg-clip-text text-transparent">
                  What Our Nail Quiz Does
                </span>
              </h2>
              <p className="text-sm text-gray-500 max-w-2xl mx-auto">
                A complete nail style analysis in <span className="text-pink-600 font-semibold">4 simple steps</span>
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-4">
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white border border-green-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-all hover:border-green-300 group"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-400 rounded-md flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <step.icon className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
            
            {/* SEO Content Paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 max-w-4xl mx-auto"
            >
              <p className="text-gray-600 text-center leading-relaxed">
                NailsQuiz.com is an expert nail style quiz designed to help you discover your perfect nail shape, type, colors, and designs based on your unique features and style preferences. Unlike generic nail advice, our tool provides personalized recommendations tailored specifically for your hands, skin tone, and lifestyle.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Who This Helps Section */}
        <section className="py-8 bg-gradient-to-br from-gray-50 to-green-50/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-6"
            >
              <span className="inline-block px-2.5 py-0.5 bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-700 rounded-full text-[10px] font-semibold mb-2">
                Perfect For Everyone
              </span>
              <h2 className="text-lg md:text-xl font-bold mb-2">
                <span className="text-gray-900">Who This </span>
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">Nail Quiz</span>
                <span className="text-gray-900"> Helps</span>
              </h2>
              <p className="text-base text-gray-500 max-w-2xl mx-auto leading-relaxed">
                Customized solutions for <span className="text-pink-600 font-semibold">every nail style</span> and preference
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {targetAudiences.map((item, index) => (
                <Link to={item.link} key={index} className="block h-full">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className={`bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100 h-full hover:border-transparent hover:ring-2 hover:ring-offset-1 flex flex-col items-center text-center group`}
                    style={{ '--ring-color': 'currentColor' }}
                  >
                    <div className={`w-10 h-10 ${item.bgColor} rounded-xl flex items-center justify-center mb-3 ${item.textColor} group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className={`text-sm font-bold mb-0.5 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>{item.title}</h3>
                    <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">{item.subtitle}</p>
                  </motion.div>
                </Link>
              ))}
            </div>

          </div>
        </section>

        {/* How It Works Schema Section */}
        <section className="py-12 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-700 rounded-full text-xs font-semibold mb-3">
                Step-by-Step Process
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                <span className="text-gray-900">How the </span>
                <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Nail Quiz</span>
                <span className="text-gray-900"> Works</span>
              </h2>
              <p className="text-sm text-gray-500 max-w-2xl mx-auto">
                Your journey to <span className="text-pink-600 font-semibold">perfect nails</span> starts here
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  num: 1,
                  title: "Answer questions about your nails and style",
                  desc: "through our quick 8-question quiz covering nail preferences, finger features, and style."
                },
                {
                  num: 2,
                  title: "Get matched with your perfect nail shape and type",
                  desc: "based on expert beauty guidelines and your unique hand features."
                },
                {
                  num: 3,
                  title: "Discover personalized nail designs and colors",
                  desc: "curated specifically for your skin tone, occasion, and style preferences."
                },
                {
                  num: 4,
                  title: "Save and share your results",
                  desc: "with your nail technician or friends for your next manicure appointment."
                }
              ].map((step, index) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-4 rounded-xl shadow-md border border-pink-100 hover:shadow-lg hover:border-pink-200 transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-purple-400 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                      <span className="text-white font-bold text-sm">{step.num}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-gray-900 mb-1 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section (Existing) */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img alt="Beautiful nail polish colors and manicure tools" className="rounded-2xl shadow-2xl w-full" src="https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80" loading="lazy" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <span className="inline-block px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-xs font-semibold">
                  Complete Care System
                </span>
                <h2 className="text-2xl md:text-3xl font-bold">
                  <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                    Comprehensive
                  </span>
                  <span className="text-gray-900"> Nail Style Guide</span>
                </h2>
                <p className="text-base text-gray-500 leading-relaxed">
                  We don't just suggest colors; we provide a <span className="text-purple-600 font-semibold">complete nail style plan</span> for your unique look.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link to="/quiz">
                  <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-400 hover:from-pink-600 hover:to-purple-500 text-white font-semibold mt-4">
                    Start Your Free Quiz
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-12 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-full text-xs font-semibold mb-3">
                Got Questions?
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                <span className="text-gray-900">Frequently </span>
                <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">Asked Questions</span>
              </h2>
              <p className="text-gray-500 text-sm">Common questions about our <span className="text-blue-600 font-semibold">nail quiz</span></p>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    className="w-full p-6 flex items-center gap-4 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                      openFAQ === index 
                        ? 'bg-gradient-to-br from-blue-500 to-cyan-400' 
                        : 'bg-gradient-to-br from-blue-100 to-cyan-100'
                    }`}>
                      <HelpCircle className={`w-5 h-5 ${openFAQ === index ? 'text-white' : 'text-blue-600'}`} />
                    </div>
                    <h3 className="flex-1 text-lg font-bold text-gray-900 leading-snug">
                      {faq.q}
                    </h3>
                    <motion.div
                      animate={{ rotate: openFAQ === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        openFAQ === index ? 'bg-blue-500' : 'bg-gray-100'
                      }`}
                    >
                      <ChevronDown className={`w-5 h-5 ${openFAQ === index ? 'text-white' : 'text-gray-500'}`} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFAQ === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0">
                          <div className="pl-14 border-l-4 border-blue-400 ml-5">
                            <p className="text-gray-600 leading-relaxed pl-4">
                              {faq.a}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-gradient-to-r from-pink-500 to-purple-400">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto space-y-4"
            >
              <Sparkles className="w-10 h-10 text-white mx-auto" />
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Ready to Discover Your Perfect Nail Style?
              </h2>
              <p className="text-base text-white/90">
                Join thousands who found their ideal nail look with our free quiz.
              </p>
              <Link to="/quiz">
                <Button size="lg" className="bg-white text-pink-600 hover:bg-gray-100 font-semibold text-lg px-8 py-6">
                  Take the Nail Quiz Now
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;