import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Check,
  Minus,
  Waves,
  CircleDot,
  Zap,
  Droplets,
  DropletOff,
  Droplet,
  HelpCircle,
  Feather,
  Layers,
  Layers3,
  Sun,
  Moon,
  Wind,
  AlertTriangle,
  CircleSlash,
  TrendingDown,
  Sparkles,
  ThumbsUp,
  CloudRain,
  CloudSun,
  Snowflake,
  Thermometer,
  Calendar,
  CalendarDays,
  CalendarRange,
  CalendarClock,
  TrendingUp,
  Shield,
  Star,
  Volume2,
  Target,
  Wrench,
  Heart,
  Leaf,
  Beaker,
  Rabbit,
  Wallet,
  Crown,
  CircleEqual
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuiz } from '@/context/QuizContext';
import { useToast } from '@/components/ui/use-toast';
import QuestionCard from '@/components/quiz/QuestionCard';
import ProgressBar from '@/components/quiz/ProgressBar';
import EmailCapture from '@/components/quiz/EmailCapture';

const quizQuestions = [
  {
    id: 'nailLength',
    question: 'What is your nail length preference?',
    options: [
      { value: 'short', label: 'Short', description: 'Practical and low-maintenance', icon: Minus, iconColor: 'text-slate-600', iconBg: 'bg-slate-100' },
      { value: 'medium', label: 'Medium', description: 'Balanced and versatile', icon: Layers, iconColor: 'text-indigo-500', iconBg: 'bg-indigo-100' },
      { value: 'long', label: 'Long', description: 'Dramatic and statement-making', icon: TrendingUp, iconColor: 'text-purple-600', iconBg: 'bg-purple-100' }
    ]
  },
  {
    id: 'nailStrength',
    question: 'How would you describe your nail strength?',
    options: [
      { value: 'weak', label: 'Weak', description: 'Breaks easily, needs protection', icon: AlertTriangle, iconColor: 'text-red-500', iconBg: 'bg-red-100' },
      { value: 'normal', label: 'Normal', description: 'Healthy and balanced', icon: Check, iconColor: 'text-green-500', iconBg: 'bg-green-100' },
      { value: 'strong', label: 'Strong', description: 'Durable and resilient', icon: Shield, iconColor: 'text-blue-600', iconBg: 'bg-blue-100' }
    ]
  },
  {
    id: 'fingerLength',
    question: 'What is your finger length?',
    options: [
      { value: 'short', label: 'Short', description: 'Petite and delicate fingers', icon: Minus, iconColor: 'text-pink-500', iconBg: 'bg-pink-100' },
      { value: 'average', label: 'Average', description: 'Balanced proportions', icon: CircleEqual, iconColor: 'text-indigo-500', iconBg: 'bg-indigo-100' },
      { value: 'long', label: 'Long', description: 'Elegant and slender fingers', icon: TrendingUp, iconColor: 'text-purple-600', iconBg: 'bg-purple-100' }
    ]
  },
  {
    id: 'nailBedWidth',
    question: 'What is your nail bed width?',
    options: [
      { value: 'narrow', label: 'Narrow', description: 'Slim nail beds', icon: Feather, iconColor: 'text-cyan-500', iconBg: 'bg-cyan-100' },
      { value: 'medium', label: 'Medium', description: 'Balanced width', icon: CircleDot, iconColor: 'text-blue-500', iconBg: 'bg-blue-100' },
      { value: 'wide', label: 'Wide', description: 'Broad nail beds', icon: Layers3, iconColor: 'text-emerald-600', iconBg: 'bg-emerald-100' }
    ]
  },
  {
    id: 'skinTone',
    question: 'What is your skin tone?',
    options: [
      { value: 'fair', label: 'Fair', description: 'Light complexion', icon: Sun, iconColor: 'text-yellow-400', iconBg: 'bg-yellow-50' },
      { value: 'medium', label: 'Medium', description: 'Warm to olive tones', icon: Droplet, iconColor: 'text-amber-600', iconBg: 'bg-amber-100' },
      { value: 'deep', label: 'Deep', description: 'Rich, dark complexion', icon: Moon, iconColor: 'text-purple-700', iconBg: 'bg-purple-100' }
    ]
  },
  {
    id: 'stylePreference',
    question: 'What is your style preference?',
    options: [
      { value: 'minimal', label: 'Minimal', description: 'Clean and understated', icon: Minus, iconColor: 'text-gray-600', iconBg: 'bg-gray-100' },
      { value: 'classy', label: 'Classy', description: 'Elegant and sophisticated', icon: Star, iconColor: 'text-rose-600', iconBg: 'bg-rose-100' },
      { value: 'bold', label: 'Bold', description: 'Eye-catching and dramatic', icon: Zap, iconColor: 'text-orange-600', iconBg: 'bg-orange-100' },
      { value: 'cute', label: 'Cute', description: 'Sweet and playful', icon: Heart, iconColor: 'text-pink-500', iconBg: 'bg-pink-100' },
      { value: 'trendy', label: 'Trendy', description: 'Current and fashionable', icon: Sparkles, iconColor: 'text-purple-600', iconBg: 'bg-purple-100' }
    ]
  },
  {
    id: 'occasion',
    question: 'What occasion are you planning for?',
    options: [
      { value: 'everyday', label: 'Everyday', description: 'Daily wear', icon: Calendar, iconColor: 'text-blue-600', iconBg: 'bg-blue-100' },
      { value: 'office', label: 'Office', description: 'Professional setting', icon: Target, iconColor: 'text-slate-600', iconBg: 'bg-slate-100' },
      { value: 'party', label: 'Party', description: 'Fun celebration', icon: Sparkles, iconColor: 'text-purple-600', iconBg: 'bg-purple-100' },
      { value: 'wedding', label: 'Wedding', description: 'Special ceremony', icon: Star, iconColor: 'text-rose-600', iconBg: 'bg-rose-100' },
      { value: 'vacation', label: 'Vacation', description: 'Travel and leisure', icon: Sun, iconColor: 'text-amber-500', iconBg: 'bg-amber-100' }
    ]
  },
  {
    id: 'maintenanceLevel',
    question: 'What is your preferred maintenance level?',
    options: [
      { value: 'low', label: 'Low', description: 'Minimal upkeep required', icon: Feather, iconColor: 'text-green-600', iconBg: 'bg-green-100' },
      { value: 'medium', label: 'Medium', description: 'Moderate care needed', icon: Layers, iconColor: 'text-blue-600', iconBg: 'bg-blue-100' },
      { value: 'high', label: 'High', description: 'Regular maintenance', icon: Crown, iconColor: 'text-purple-600', iconBg: 'bg-purple-100' }
    ]
  }
];

const Quiz = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { currentStep, setCurrentStep, answers, updateAnswer, userEmail, setUserEmail } = useQuiz();
  const [showEmailCapture, setShowEmailCapture] = useState(false);

  useEffect(() => {
    if (Object.keys(answers).length === 0 && currentStep === 0) {
      setShowEmailCapture(false);
    }
  }, [answers, currentStep]);

  const totalSteps = quizQuestions.length;
  const currentQuestion = quizQuestions[currentStep];
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleAnswer = (value) => {
    if (currentQuestion.multiSelect) {
      const currentAnswers = answers[currentQuestion.id] || [];
      if (currentAnswers.includes(value)) {
        updateAnswer(
          currentQuestion.id,
          currentAnswers.filter(v => v !== value)
        );
      } else {
        updateAnswer(currentQuestion.id, [...currentAnswers, value]);
      }
    } else {
      updateAnswer(currentQuestion.id, value);
    }
  };

  const handleNext = () => {
    const currentAnswer = answers[currentQuestion.id];
    
    if (!currentAnswer || (Array.isArray(currentAnswer) && currentAnswer.length === 0)) {
      toast({
        title: "Please select an answer",
        description: "You need to select at least one option to continue.",
        variant: "destructive"
      });
      return;
    }

    if (currentStep === totalSteps - 1) {
      setShowEmailCapture(true);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleEmailSubmit = (email) => {
    setUserEmail(email);
    navigate('/results');
  };

  return (
    <>
      <Helmet>
        <title>Nail Quiz - Find Your Perfect Nail Style | NailsQuiz.com</title>
        <meta name="description" content="Take our comprehensive 8-question nail quiz to discover your perfect nail shape, type, colors, and designs based on your unique features and style." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            {/* Header */}
            <div className="text-center space-y-2">
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                Discover Your Perfect Nail Style
              </h1>
              <p className="text-sm text-gray-600">
                Answer {totalSteps} questions to get your personalized nail recommendations
              </p>
            </div>

            {/* Progress Bar */}
            <ProgressBar progress={progress} currentStep={currentStep + 1} totalSteps={totalSteps} />

            {/* Question Card */}
            <AnimatePresence mode="wait">
              {!showEmailCapture ? (
                <QuestionCard
                  key={currentStep}
                  question={currentQuestion}
                  answer={answers[currentQuestion.id]}
                  onAnswer={handleAnswer}
                />
              ) : (
                <EmailCapture onSubmit={handleEmailSubmit} />
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            {!showEmailCapture && (
              <div className="flex justify-between items-center pt-6">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="border-2 border-pink-500 text-pink-600 hover:bg-pink-50"
                >
                  <ChevronLeft className="w-5 h-5 mr-2" />
                  Previous
                </Button>

                <div className="text-sm text-gray-600">
                  Question {currentStep + 1} of {totalSteps}
                </div>

                <Button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-pink-500 to-purple-400 hover:from-pink-600 hover:to-purple-500 text-white font-semibold"
                >
                  {currentStep === totalSteps - 1 ? (
                    <>
                      Complete
                      <Check className="w-5 h-5 ml-2" />
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Quiz;