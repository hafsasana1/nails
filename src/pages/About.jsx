import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Heart, Zap, Users, Award, Sparkles, GraduationCap, Shield, CheckCircle, BookOpen, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Personalized Style',
      description: 'Your hands are your canvas. We believe in finding the perfect nail style that complements your unique personality and physical features.'
    },
    {
      icon: Zap,
      title: 'Trend Innovation',
      description: 'We blend AI technology with the latest manicure trends to keep your nail game ahead of the curve with fresh ideas.'
    },
    {
      icon: Users,
      title: 'Style Community',
      description: 'Join a community of enthusiasts sharing inspiration, designs, and the best tips for achieving salon-quality results at home.'
    },
    {
      icon: Award,
      title: 'Expert Quality',
      description: 'Our style recommendations are curated by professional manicurists and nail artists to ensure high-quality, aesthetic results.'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Style Discoveries' },
    { number: '100,000+', label: 'Perfect Matches' },
    { number: '4.9/5', label: 'User Love' },
    { number: '95%', label: 'Match Accuracy' }
  ];

  const experts = [
    {
      name: 'Elena Rodriguez',
      title: 'Lead Nail Artist',
      credentials: 'Master Manicurist, Editorial Stylist',
      experience: '12+ years in high-fashion nail design',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Marcus Thompson',
      title: 'Style Specialist',
      credentials: 'Licensed Cosmetologist, Trend Analyst',
      experience: '10+ years in beauty and nail aesthetics',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Dr. Sarah Mitchell',
      title: 'Science & Health Advisor',
      credentials: 'Ph.D. in Dermatology, Nail Health Expert',
      experience: '15+ years in nail structure research',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face'
    }
  ];

  const credentials = [
    {
      icon: GraduationCap,
      title: 'Artist-Curated Styles',
      description: 'Every recommendation is inspired by professional nail artists and global manicure trends.'
    },
    {
      icon: BookOpen,
      title: 'Aesthetic Research',
      description: 'Our design matches are based on color theory, hand anatomy, and style psychology.'
    },
    {
      icon: Shield,
      title: 'Verified Techniques',
      description: 'We only recommend shapes and types that are proven to be both beautiful and practical for your lifestyle.'
    },
    {
      icon: CheckCircle,
      title: 'Transparent Inspiration',
      description: 'We provide clear visual guides and step-by-step logic for every style we recommend.'
    }
  ];

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Nails Quiz - Your Nail Style Destination",
    "description": "Discover the mission behind Nails Quiz: helping you find the perfect nail ideas, shapes, and styles using AI and expert artistry.",
    "url": "https://nailsquiz.com/about",
    "mainEntity": {
      "@type": "Organization",
      "name": "Nails Quiz",
      "description": "AI-powered personalized nail style and design recommendations",
      "foundingDate": "2023",
      "url": "https://nailsquiz.com",
      "sameAs": [
        "https://facebook.com/nailsquiz",
        "https://instagram.com/nailsquiz",
        "https://twitter.com/nailsquiz"
      ],
      "knowsAbout": [
        "Nail Art",
        "Manicure Trends",
        "Nail Shapes",
        "Color Theory",
        "Hand Aesthetics"
      ]
    }
  };

  return (
    <>
      <Helmet>
        <title>About Nails Quiz - Discover Your Perfect Nail Style & Ideas</title>
        <meta name="description" content="Learn how Nails Quiz uses AI and expert artistry to help you find your perfect nail shape, color, and design. Meet our team of style experts." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://nailsquiz.com/about" />
        <meta property="og:title" content="About Nails Quiz - Expert Nail Style Guidance" />
        <meta property="og:description" content="Discover the secret to perfect nails. Our team of artists and experts are here to guide your style journey." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://nailsquiz.com/about" />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen bg-white">
        <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-white py-10">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <h1 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                  Discover Your Signature Style with{' '}
                  <span className="bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
                    AI & Artistry
                  </span>
                </h1>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Nails Quiz combines intelligent analysis with professional manicure aesthetics to help you discover the perfect nail ideas that celebrate your unique beauty.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <div className="flex items-center gap-1.5 bg-pink-100 px-3 py-1.5 rounded-full">
                    <CheckCircle className="w-3.5 h-3.5 text-pink-600" />
                    <span className="text-pink-700 font-medium text-xs">Artist-Reviewed</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-purple-100 px-3 py-1.5 rounded-full">
                    <Shield className="w-3.5 h-3.5 text-purple-600" />
                    <span className="text-purple-700 font-medium text-xs">Aesthetic-First</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-blue-100 px-3 py-1.5 rounded-full">
                    <Star className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-blue-700 font-medium text-xs">50K+ Style Discoveries</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <img 
                  alt="Elegant manicure with stylish nail art design" 
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]" 
                  src="/attached_assets/stock_images/beautiful_stylish_na_8c4a5032.jpg" 
                  loading="lazy" 
                />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-10 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Meet Our Style Curators</h2>
              <p className="text-sm text-gray-600 max-w-2xl mx-auto">
                Our recommendations are curated by nail artists and beauty specialists with a passion for aesthetics.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-5">
              {experts.map((expert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow text-center"
                >
                  <img
                    src={expert.image}
                    alt={expert.name}
                    className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-pink-100"
                    loading="lazy"
                  />
                  <h3 className="text-sm font-bold text-gray-900 mb-0.5">{expert.name}</h3>
                  <p className="text-pink-600 font-medium text-xs mb-2">{expert.title}</p>
                  <div className="space-y-1 text-xs text-gray-600">
                    <p className="flex items-center justify-center gap-1.5">
                      <GraduationCap className="w-3 h-3 text-purple-500" />
                      {expert.credentials}
                    </p>
                    <p className="flex items-center justify-center gap-1.5">
                      <Award className="w-3 h-3 text-pink-500" />
                      {expert.experience}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 bg-gradient-to-br from-pink-50 to-purple-50">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Our Aesthetic Framework</h2>
              <p className="text-sm text-gray-600 max-w-2xl mx-auto">
                We combine science and art to find your perfect manicure match.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-5">
              {credentials.map((cred, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-5 shadow-md flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-400 rounded-lg flex items-center justify-center">
                      <cred.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-1">{cred.title}</h3>
                    <p className="text-gray-600 text-sm">{cred.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto text-center space-y-4"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-400 rounded-full flex items-center justify-center mx-auto">
                <Target className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">Our Vision</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Our vision is to empower every individual to express their unique style through the art of nail design. By providing professional-grade style matching to everyone, we make beauty discovery easy, fun, and deeply personal.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-10 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent mb-1">
                    {stat.number}
                  </p>
                  <p className="text-gray-600 font-medium text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Our Style Values</h2>
              <p className="text-sm text-gray-600">What inspires our nail style recommendations</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center space-y-3 group"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-400 rounded-lg flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <value.icon className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 bg-gradient-to-r from-pink-500 to-purple-400">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto space-y-4"
            >
              <Sparkles className="w-10 h-10 text-white mx-auto" />
              <h2 className="text-xl md:text-2xl font-bold text-white">
                Ready for Your Next Manicure?
              </h2>
              <p className="text-sm text-white/90">
                Discover the perfect nail ideas that will make your hands stand out
              </p>
              <Link to="/quiz">
                <Button size="default" className="bg-white text-pink-600 hover:bg-gray-100 font-semibold px-6 py-2">
                  Discover Your Style
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
