import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  Share2, 
  RefreshCw, 
  Sparkles, 
  Check,
  Star,
  ChevronDown,
  Heart,
  Palette,
  Scissors,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuiz } from '@/context/QuizContext';
import { useToast } from '@/components/ui/use-toast';

// FAQ Accordion Component
const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <motion.div 
    className="border-b border-gray-200 last:border-b-0"
    initial={false}
  >
    <button
      onClick={onClick}
      className="w-full py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors rounded-lg px-4"
    >
      <span className="font-semibold text-gray-900 pr-4">{question}</span>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
      </motion.div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="overflow-hidden"
        >
          <p className="px-4 pb-4 text-gray-600 leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const NailResults = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { answers, userEmail, generatedRoutine, setGeneratedRoutine, resetQuiz } = useQuiz();
  const [isGenerating, setIsGenerating] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(null);

  useEffect(() => {
    if (!answers || Object.keys(answers).length === 0) {
      navigate('/quiz');
      return;
    }

    if (!generatedRoutine) {
      generateNailRecommendations();
    }
  }, [answers, generatedRoutine]);

  const generateNailRecommendations = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const nailLength = answers.nailLength || 'medium';
    const nailStrength = answers.nailStrength || 'normal';
    const fingerLength = answers.fingerLength || 'average';
    const nailBedWidth = answers.nailBedWidth || 'medium';
    const skinTone = answers.skinTone || 'medium';
    const stylePreference = answers.stylePreference || 'classy';
    const occasion = answers.occasion || 'everyday';
    const maintenanceLevel = answers.maintenanceLevel || 'medium';

    // Nail Shape Logic
    const getNailShape = () => {
      if (nailStrength === 'weak') {
        return { shape: 'Short Square', alt: 'Oval' };
      }
      if (fingerLength === 'short' && nailBedWidth === 'wide') {
        return { shape: 'Oval', alt: 'Almond' };
      }
      if (fingerLength === 'long' && nailBedWidth === 'narrow') {
        return { shape: 'Coffin', alt: 'Stiletto' };
      }
      if (nailStrength === 'strong') {
        return { shape: 'Coffin', alt: 'Almond' };
      }
      return { shape: 'Almond', alt: 'Oval' };
    };

    // Nail Type Logic
    const getNailType = () => {
      if (nailStrength === 'weak' && maintenanceLevel === 'low') {
        return { type: 'Natural', alt: 'Gel' };
      }
      if (nailStrength === 'normal' && maintenanceLevel === 'medium') {
        return { type: 'Gel', alt: 'Gel-X' };
      }
      if (nailStrength === 'strong' && maintenanceLevel === 'high') {
        return { type: 'Acrylic', alt: 'Gel-X' };
      }
      if (maintenanceLevel === 'low') {
        return { type: 'Natural', alt: 'Gel' };
      }
      if (maintenanceLevel === 'high') {
        return { type: 'Acrylic', alt: 'Gel-X' };
      }
      return { type: 'Gel', alt: 'Gel-X' };
    };

    // Nail Color Logic
    const getNailColors = () => {
      const colorMap = {
        fair: {
          primary: ['Soft Pink', 'Nude Beige', 'Baby Blue', 'Lavender'],
          secondary: ['Peach', 'Light Coral', 'Mint Green', 'Champagne'],
          avoid: ['Very Dark Browns', 'Neon Orange']
        },
        medium: {
          primary: ['Rose', 'Classic Red', 'Warm Nude', 'Terracotta'],
          secondary: ['Burgundy', 'Olive Green', 'Dusty Pink', 'Caramel'],
          avoid: ['Pale Yellow', 'Very Light Pastels']
        },
        deep: {
          primary: ['Bold Red', 'Pure White', 'Emerald Green', 'Royal Blue'],
          secondary: ['Gold', 'Deep Purple', 'Hot Pink', 'Metallic Silver'],
          avoid: ['Pale Nudes', 'Light Beige']
        }
      };
      return colorMap[skinTone] || colorMap.medium;
    };

    // Nail Designs Logic
    const getNailDesigns = () => {
      const baseDesigns = [];
      
      if (stylePreference === 'minimal') {
        baseDesigns.push(
          { name: 'Clean Nude Nails', description: 'Simple and elegant bare nails with clear coat', occasion: 'Everyday' },
          { name: 'Single Accent Nail', description: 'One decorated nail with subtle design', occasion: 'Office' },
          { name: 'Thin French Tips', description: 'Classic white tips with minimal thickness', occasion: 'Professional' }
        );
      }
      
      if (stylePreference === 'classy') {
        baseDesigns.push(
          { name: 'Classic French Manicure', description: 'Timeless white tips on nude base', occasion: 'Wedding' },
          { name: 'Elegant Nude with Gold', description: 'Soft nude with delicate gold accents', occasion: 'Office' },
          { name: 'Pearl Embellishments', description: 'Sophisticated pearl details on neutral base', occasion: 'Special Events' }
        );
      }
      
      if (stylePreference === 'bold') {
        baseDesigns.push(
          { name: 'High-Contrast Geometric', description: 'Bold shapes in contrasting colors', occasion: 'Party' },
          { name: 'Metallic Chrome Finish', description: 'Eye-catching mirror-like metallic nails', occasion: 'Night Out' },
          { name: 'Black & White Art', description: 'Dramatic monochrome nail art', occasion: 'Fashion Events' }
        );
      }
      
      if (stylePreference === 'cute') {
        baseDesigns.push(
          { name: 'Heart Accent Nails', description: 'Sweet heart designs on pastel base', occasion: 'Date Night' },
          { name: 'Floral Patterns', description: 'Delicate flowers in soft colors', occasion: 'Spring/Summer' },
          { name: 'Polka Dot Fun', description: 'Playful dots in coordinating colors', occasion: 'Casual' }
        );
      }
      
      if (stylePreference === 'trendy') {
        baseDesigns.push(
          { name: 'Glazed Donut Nails', description: 'Pearly iridescent finish trending now', occasion: 'Instagram-Worthy' },
          { name: 'Swirl Marble Effect', description: 'Modern swirled patterns in trending colors', occasion: 'Fashion Forward' },
          { name: 'Negative Space Design', description: 'Contemporary bare nail incorporated into design', occasion: 'Trendsetter' }
        );
      }

      // Add occasion-specific designs
      if (occasion === 'wedding') {
        baseDesigns.push(
          { name: 'Bridal White & Lace', description: 'Delicate lace patterns on white base', occasion: 'Wedding' },
          { name: 'Soft Pink with Crystals', description: 'Romantic pink with subtle sparkle', occasion: 'Wedding' }
        );
      }
      
      if (occasion === 'vacation') {
        baseDesigns.push(
          { name: 'Tropical Sunset Ombre', description: 'Gradient of warm vacation colors', occasion: 'Vacation' },
          { name: 'Beach-Inspired Blues', description: 'Ocean-themed designs and colors', occasion: 'Vacation' }
        );
      }

      // Ensure we have at least 8 designs
      while (baseDesigns.length < 10) {
        baseDesigns.push(
          { name: 'Ombre Gradient', description: 'Smooth color transition from base to tip', occasion: 'Versatile' },
          { name: 'Glitter Accent', description: 'Sparkle on one or two accent nails', occasion: 'Party' },
          { name: 'Matte Finish', description: 'Modern non-shiny topcoat', occasion: 'Everyday' },
          { name: 'Color Block Design', description: 'Bold sections of different colors', occasion: 'Creative' }
        );
      }

      return baseDesigns.slice(0, 12);
    };

    // Occasion Tips
    const getOccasionTips = () => {
      const tips = {
        everyday: 'For daily wear, choose durable finishes and neutral colors that complement any outfit. Keep nails at a practical length to avoid breakage during daily tasks.',
        office: 'Professional settings call for subtle, well-groomed nails. Stick to neutral tones, classic shapes, and avoid overly long lengths or bold designs.',
        party: 'Have fun with bold colors, glitter, and eye-catching designs. This is your chance to experiment with trends and make a statement.',
        wedding: 'Choose timeless, elegant designs that will look beautiful in photos. Soft pinks, nudes, and classic French manicures are always appropriate.',
        vacation: 'Opt for long-lasting gel or dip powder to withstand sun, water, and activities. Bright, fun colors match the vacation mood.'
      };
      return tips[occasion] || tips.everyday;
    };

    // Nail Care Tips
    const getNailCareTips = () => {
      const tips = [];
      
      if (nailStrength === 'weak') {
        tips.push('Apply nail strengthener 2-3 times per week to build resilience');
        tips.push('Keep nails shorter to prevent breakage and splitting');
        tips.push('Use cuticle oil daily to nourish and protect nail beds');
        tips.push('Avoid harsh chemicals and always wear gloves when cleaning');
      } else if (nailStrength === 'normal') {
        tips.push('Maintain healthy nails with weekly cuticle oil application');
        tips.push('File nails in one direction to prevent splitting');
        tips.push('Apply base coat before polish to protect nail surface');
        tips.push('Give nails a break from polish every few weeks');
      } else {
        tips.push('Your strong nails can handle most nail types and lengths');
        tips.push('Regular filing keeps edges smooth and prevents snagging');
        tips.push('Moisturize cuticles to maintain overall nail health');
        tips.push('Use quality products to maintain nail strength');
      }

      if (maintenanceLevel === 'low') {
        tips.push('Choose low-maintenance options like natural nails or gel polish');
        tips.push('Keep a simple routine: file, buff, and moisturize weekly');
      } else if (maintenanceLevel === 'high') {
        tips.push('Schedule regular salon appointments every 2-3 weeks');
        tips.push('Invest in quality nail care products for at-home maintenance');
      }

      return tips.slice(0, 6);
    };

    const nailShape = getNailShape();
    const nailType = getNailType();
    const nailColors = getNailColors();
    const nailDesigns = getNailDesigns();

    const recommendations = {
      nailProfile: {
        shape: nailShape.shape,
        alternateShape: nailShape.alt,
        type: nailType.type,
        alternateType: nailType.alt,
        length: nailLength,
        strength: nailStrength,
        fingerLength: fingerLength,
        nailBedWidth: nailBedWidth,
        skinTone: skinTone,
        style: stylePreference,
        occasion: occasion,
        maintenance: maintenanceLevel
      },
      nailDesigns: nailDesigns,
      nailColors: nailColors,
      occasionTips: getOccasionTips(),
      careTips: getNailCareTips()
    };

    setGeneratedRoutine(recommendations);
    setIsGenerating(false);

    localStorage.setItem('nailquiz_results', JSON.stringify(recommendations));
    localStorage.setItem('nailquiz_answers', JSON.stringify(answers));
  };

  const handleDownloadPDF = () => {
    toast({
      title: "PDF download feature coming soon!",
      description: "We're working on making your results downloadable."
    });
  };

  const handleShare = () => {
    toast({
      title: "Share feature coming soon!",
      description: "Soon you'll be able to share your nail style with friends."
    });
  };

  const handleRetake = () => {
    resetQuiz();
    setTimeout(() => {
      navigate('/quiz');
    }, 0);
  };

  if (isGenerating || !generatedRoutine) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center space-y-6"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-16 h-16 text-pink-500 mx-auto" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Creating Your Perfect Nail Style...
            </h2>
            <p className="text-gray-600">
              Analyzing your answers and crafting personalized recommendations
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  const faqs = [
    {
      question: "How do I know which nail shape suits me best?",
      answer: "The best nail shape depends on your finger length and nail bed width. Short fingers look best with oval or almond shapes that elongate. Long fingers can pull off dramatic coffin or stiletto shapes. Wide nail beds benefit from oval shapes, while narrow beds suit coffin or stiletto styles."
    },
    {
      question: "What's the difference between gel and acrylic nails?",
      answer: "Gel nails are lighter, more flexible, and cure under UV light. They look more natural and are easier to remove. Acrylic nails are stronger, more durable, and better for very long lengths. They're applied with liquid and powder and air-dry. Choose based on your lifestyle and maintenance preference."
    },
    {
      question: "How can I make my nail polish last longer?",
      answer: "Start with clean, dry nails. Apply a base coat, two thin coats of color, and a top coat. Seal the free edge of each nail. Avoid hot water for 2 hours after painting. Reapply top coat every 2-3 days. Use cuticle oil daily to prevent chipping."
    },
    {
      question: "What colors look best on my skin tone?",
      answer: "Fair skin tones shine with soft pinks, nudes, and pastels. Medium skin tones look stunning in rose, red, and warm neutrals. Deep skin tones pop with bold reds, pure white, and jewel tones. However, confidence is key—wear what makes you feel beautiful!"
    },
    {
      question: "How often should I get my nails done?",
      answer: "Natural polish: 5-7 days. Gel polish: 2-3 weeks. Acrylic or gel extensions: 2-3 weeks for fills. Dip powder: 3-4 weeks. Listen to your nails—if you see significant growth or lifting, it's time for maintenance."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Best Nail Shape & Type for You: {generatedRoutine?.nailProfile?.shape} {generatedRoutine?.nailProfile?.type} Nails | NailsQuiz.com</title>
        <meta name="description" content={`Discover why ${generatedRoutine?.nailProfile?.shape} ${generatedRoutine?.nailProfile?.type} nails are perfect for you. Get personalized nail colors, designs, and care tips based on your unique features.`} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="text-center space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.6 }}
                className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-400 rounded-full flex items-center justify-center mx-auto"
              >
                <Sparkles className="w-10 h-10 text-white" />
              </motion.div>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
                Best Nail Shape & Type for You: <span className="bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">{generatedRoutine.nailProfile.shape} {generatedRoutine.nailProfile.type} Nails</span>
              </h1>
              <p className="text-lg font-semibold text-gray-700 max-w-3xl mx-auto">
                Personalized recommendations for {generatedRoutine.nailProfile.shape.toLowerCase()} shaped {generatedRoutine.nailProfile.type.toLowerCase()} nails based on your unique finger features and style preferences.
              </p>
              {userEmail && (
                <p className="text-gray-600">
                  Created exclusively for {userEmail}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                onClick={handleDownloadPDF}
                className="bg-gradient-to-r from-pink-500 to-purple-400 hover:from-pink-600 hover:to-purple-500 text-white font-semibold"
              >
                <Download className="w-5 h-5 mr-2" />
                Download PDF
              </Button>
              <Button
                onClick={handleShare}
                variant="outline"
                className="border-2 border-pink-500 text-pink-600 hover:bg-pink-50"
              >
                <Share2 className="w-5 h-5 mr-2" />
                Share
              </Button>
              <Button
                onClick={handleRetake}
                variant="outline"
                className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Retake Quiz
              </Button>
            </div>

            {/* Section 1: Your Best Nail Match */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-pink-500" />
                Why {generatedRoutine.nailProfile.shape} {generatedRoutine.nailProfile.type} Nails Are Perfect for You
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                      <Scissors className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Recommended Shape</h3>
                      <p className="text-sm text-gray-600">Perfect for your fingers</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-pink-600 mb-2">{generatedRoutine.nailProfile.shape}</p>
                  <p className="text-sm text-gray-600">Alternative: {generatedRoutine.nailProfile.alternateShape}</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Recommended Type</h3>
                      <p className="text-sm text-gray-600">Best for your lifestyle</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-purple-600 mb-2">{generatedRoutine.nailProfile.type}</p>
                  <p className="text-sm text-gray-600">Alternative: {generatedRoutine.nailProfile.alternateType}</p>
                </div>
              </div>
            </div>

            {/* Section 2: Nail Designs For You */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Heart className="w-6 h-6 text-pink-500" />
                {generatedRoutine.nailProfile.shape} Nail Designs & Ideas for {generatedRoutine.nailProfile.style.charAt(0).toUpperCase() + generatedRoutine.nailProfile.style.slice(1)} Style
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {generatedRoutine.nailDesigns.map((design, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-pink-50 to-purple-50 p-5 rounded-xl hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-gray-900">{design.name}</h3>
                      <span className="text-xs bg-pink-500 text-white px-2 py-1 rounded-full">Trending</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{design.description}</p>
                    <span className="inline-block text-xs bg-white px-3 py-1 rounded-full text-gray-700 font-medium">
                      {design.occasion}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Section 3: Best Nail Colors */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Palette className="w-6 h-6 text-pink-500" />
                Best Nail Colors for {generatedRoutine.nailProfile.skinTone.charAt(0).toUpperCase() + generatedRoutine.nailProfile.skinTone.slice(1)} Skin Tone
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Check className="w-5 h-5 text-emerald-500" />
                    Primary Colors
                  </h3>
                  <div className="space-y-3">
                    {generatedRoutine.nailColors.primary.map((color, index) => (
                      <div key={index} className="group relative bg-gradient-to-r from-emerald-50 to-green-50 hover:from-emerald-100 hover:to-green-100 px-4 py-3 rounded-xl text-gray-800 font-medium shadow-sm hover:shadow-md transition-all border border-emerald-200 flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full shadow-md border-2 border-white ${
                          color.toLowerCase().includes('pink') ? 'bg-gradient-to-br from-pink-300 to-pink-500' :
                          color.toLowerCase().includes('nude') || color.toLowerCase().includes('beige') ? 'bg-gradient-to-br from-amber-100 to-amber-200' :
                          color.toLowerCase().includes('blue') ? 'bg-gradient-to-br from-blue-300 to-blue-500' :
                          color.toLowerCase().includes('lavender') ? 'bg-gradient-to-br from-purple-300 to-purple-400' :
                          color.toLowerCase().includes('rose') ? 'bg-gradient-to-br from-rose-400 to-rose-600' :
                          color.toLowerCase().includes('red') ? 'bg-gradient-to-br from-red-500 to-red-700' :
                          color.toLowerCase().includes('terracotta') ? 'bg-gradient-to-br from-orange-400 to-red-500' :
                          color.toLowerCase().includes('emerald') || color.toLowerCase().includes('green') ? 'bg-gradient-to-br from-emerald-400 to-emerald-600' :
                          color.toLowerCase().includes('white') ? 'bg-gradient-to-br from-gray-50 to-white border-gray-300' :
                          'bg-gradient-to-br from-purple-400 to-purple-600'
                        }`}></div>
                        <span className="flex-1">{color}</span>
                        <Sparkles className="w-4 h-4 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5 text-blue-500" />
                    Secondary Colors
                  </h3>
                  <div className="space-y-3">
                    {generatedRoutine.nailColors.secondary.map((color, index) => (
                      <div key={index} className="group relative bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 px-4 py-3 rounded-xl text-gray-800 font-medium shadow-sm hover:shadow-md transition-all border border-blue-200 flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full shadow-md border-2 border-white ${
                          color.toLowerCase().includes('peach') ? 'bg-gradient-to-br from-orange-200 to-orange-300' :
                          color.toLowerCase().includes('coral') ? 'bg-gradient-to-br from-coral-300 to-coral-400' :
                          color.toLowerCase().includes('mint') || color.toLowerCase().includes('green') ? 'bg-gradient-to-br from-emerald-200 to-emerald-300' :
                          color.toLowerCase().includes('champagne') ? 'bg-gradient-to-br from-yellow-100 to-amber-200' :
                          color.toLowerCase().includes('burgundy') ? 'bg-gradient-to-br from-red-700 to-red-900' :
                          color.toLowerCase().includes('olive') ? 'bg-gradient-to-br from-lime-600 to-green-700' :
                          color.toLowerCase().includes('pink') ? 'bg-gradient-to-br from-pink-200 to-pink-300' :
                          color.toLowerCase().includes('caramel') ? 'bg-gradient-to-br from-amber-400 to-amber-600' :
                          color.toLowerCase().includes('gold') ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                          color.toLowerCase().includes('purple') ? 'bg-gradient-to-br from-purple-500 to-purple-700' :
                          color.toLowerCase().includes('silver') ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                          'bg-gradient-to-br from-indigo-400 to-indigo-600'
                        }`}></div>
                        <span className="flex-1">{color}</span>
                        <Heart className="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-5 h-5 text-red-500 font-bold">✕</span>
                    Colors to Avoid
                  </h3>
                  <div className="space-y-3">
                    {generatedRoutine.nailColors.avoid.map((color, index) => (
                      <div key={index} className="group relative bg-gradient-to-r from-red-50 to-rose-50 hover:from-red-100 hover:to-rose-100 px-4 py-3 rounded-xl text-gray-800 font-medium shadow-sm hover:shadow-md transition-all border border-red-200 flex items-center gap-3 opacity-75">
                        <div className={`w-8 h-8 rounded-full shadow-md border-2 border-white ${
                          color.toLowerCase().includes('brown') ? 'bg-gradient-to-br from-amber-800 to-amber-950' :
                          color.toLowerCase().includes('orange') ? 'bg-gradient-to-br from-orange-500 to-orange-600' :
                          color.toLowerCase().includes('yellow') ? 'bg-gradient-to-br from-yellow-300 to-yellow-400' :
                          color.toLowerCase().includes('pastel') ? 'bg-gradient-to-br from-pink-100 to-blue-100' :
                          color.toLowerCase().includes('nude') || color.toLowerCase().includes('beige') ? 'bg-gradient-to-br from-stone-200 to-stone-300' :
                          'bg-gradient-to-br from-gray-400 to-gray-600'
                        }`}></div>
                        <span className="flex-1">{color}</span>
                        <span className="text-red-500 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">✕</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Occasion Tips */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-4">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-pink-500" />
                {generatedRoutine.nailProfile.shape} Nail Tips for {generatedRoutine.nailProfile.occasion.charAt(0).toUpperCase() + generatedRoutine.nailProfile.occasion.slice(1)} Occasions
              </h2>
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-xl">
                <p className="text-gray-700 leading-relaxed">{generatedRoutine.occasionTips}</p>
              </div>
            </div>

            {/* Section 5: Nail Care Tips */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Shield className="w-6 h-6 text-pink-500" />
                {generatedRoutine.nailProfile.type} Nail Care Tips for {generatedRoutine.nailProfile.strength.charAt(0).toUpperCase() + generatedRoutine.nailProfile.strength.slice(1)} Nails
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {generatedRoutine.careTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-3 bg-gradient-to-br from-pink-50 to-purple-50 p-4 rounded-xl">
                    <Check className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <span className="text-pink-500">❓</span>
                Frequently Asked Questions
              </h2>
              <div className="space-y-2">
                {faqs.map((faq, index) => (
                  <FAQItem
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openFAQ === index}
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  />
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center space-y-4 py-8">
              <h3 className="text-2xl font-bold text-gray-900">Want to Try a Different Style?</h3>
              <Button
                onClick={handleRetake}
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-purple-400 hover:from-pink-600 hover:to-purple-500 text-white font-semibold"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Take Quiz Again
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default NailResults;
