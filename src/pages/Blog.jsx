import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Tag, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 20,
    title: 'Weak Nails Recovery: The Definitive 90-Day Guide to Restoring Strength',
    excerpt: 'Stop peeling and breaking. Learn the science-backed methods to strengthen weak, brittle nails with our expert-designed 90-day recovery protocol.',
    date: '2026-01-07',
    readTime: '35 min read',
    category: 'Health Recovery',
    slug: '/blog/weak-nails-strength-guide',
    image: '/attached_assets/stock_images/weak_brittle_nails_t_7ae55154.jpg',
    wordCount: '3,500+'
  },
  {
    id: 19,
    title: 'The Complete Occasion Nail Guide: Master Boardroom to Ballroom Styles',
    excerpt: 'Expert advice on choosing the perfect nail style for every life event. From professional office etiquette to dream bridal manicure trends.',
    date: '2026-01-07',
    readTime: '38 min read',
    category: 'Lifestyle',
    slug: '/blog/lifestyle-nails-guide',
    image: '/attached_assets/stock_images/professional_office__6eb807af.jpg',
    wordCount: '3,200+'
  },
  {
    id: 18,
    title: 'Trending Nail Designs 2026: The Ultimate Guide to Modern Aesthetics',
    excerpt: 'Discover the designs dominating social feeds this year. From minimalist quiet luxury to architectural 3D art, we break down every 2026 trend.',
    date: '2026-01-07',
    readTime: '40 min read',
    category: 'Style & Trends',
    slug: '/blog/trending-nail-designs-guide',
    image: '/attached_assets/stock_images/modern_trendy_nail_d_8dc69025.jpg',
    wordCount: '3,800+'
  },
  {
    id: 17,
    title: 'Natural, Gel, vs. Acrylic Nails: The Ultimate 2026 Guide to Choosing Your Perfect Manicure',
    excerpt: 'Comprehensive expert guide comparing natural, gel, and acrylic nails. Learn about durability, application processes, maintenance, and how to choose the best type for your lifestyle and nail health.',
    date: '2026-01-07',
    readTime: '45 min read',
    category: 'Expert Guide',
    slug: '/blog/natural-gel-acrylic-nails-guide',
    image: '/attached_assets/stock_images/professional_manicur_ded17674.jpg',
    wordCount: '3,500+'
  },
  {
    id: 16,
    title: 'How to Shape Almond Nails: The Definitive Step-by-Step Guide',
    excerpt: 'Master the art of shaping almond nails at home with our professional tutorial. Learn filing techniques, essential tools, and maintenance tips for the most elegant manicure.',
    date: '2026-01-07',
    readTime: '25 min read',
    category: 'Tutorial',
    slug: '/blog/how-to-shape-almond-nails',
    image: '/images/blog/almond-shaping-1.png',
    wordCount: '2,000+'
  },
  {
    id: 15,
    title: 'The Ultimate Nail Shape Chart: Finding Your Perfect Manicure Style',
    excerpt: 'Discover the definitive nail shape chart. Learn about almond, square, coffin, stiletto, and oval shapes to find which style best suits your finger anatomy and lifestyle.',
    date: '2026-01-07',
    readTime: '30 min read',
    category: 'Style Guide',
    slug: '/blog/nail-shape-chart',
    image: '/images/blog/nail-shape-chart-1.jpg',
    wordCount: '2,500+'
  },
  {
    id: 14,
    title: 'What are Pink and White Nails? The Ultimate Guide to the Perfect French Manicure',
    excerpt: 'Discover everything you need to know about pink and white nails. Learn about the application process, costs, maintenance, and why this "permanent French manicure" is a timeless favorite.',
    date: '2026-01-07',
    readTime: '28 min read',
    category: 'Nail Basics',
    slug: '/blog/what-are-pink-and-white-nails',
    image: '/images/blog/pink-white-nails-1.jpg',
    wordCount: '2,000+'
  },
  {
    id: 11,
    title: 'Solar Pink and White Nails: The Ultimate Guide to the Permanent French Manicure',
    excerpt: 'Discover why Solar nails are the premium choice for durability and style. Learn the application process, maintenance tips, and why they outperform traditional acrylics.',
    date: '2026-01-07',
    readTime: '25 min read',
    category: 'Nail Technology',
    slug: '/blog/solar-pink-and-white-nails',
    image: 'https://nailsquiz.com/attached_assets/stock_images/pink_and_white_nails_77b3d333.jpg',
    wordCount: '2,200+'
  },
  {
    id: 1,
    title: 'The Science of Nail Color Matching: Finding Your Perfect Shade for Every Skin Tone',
    excerpt: 'Unlock the secrets of nail color matching. This 2,400+ word expert guide explores color theory, skin undertones, and shade recommendations for every complexion.',
    date: '2026-01-07',
    readTime: '22 min read',
    category: 'Color Theory',
    slug: '/blog/nail-color-matching-guide',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b',
    wordCount: '2,400+'
  },
  {
    id: 12,
    title: 'The Ultimate Guide to Seasonal Nail Care: Protecting Your Manicure Year-Round',
    excerpt: 'Discover how to adapt your nail care routine for every season. Expert tips for protecting nails in winter, spring, summer, and fall for long-lasting health and beauty.',
    date: '2026-01-07',
    readTime: '20 min read',
    category: 'Seasonal Care',
    slug: '/blog/seasonal-nail-care-guide',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53',
    wordCount: '1,800+'
  }
];

const schemaMarkup = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Nail Care Blog",
  "description": "Expert nail care tips, guides, and advice to help you achieve healthy, beautiful nails. Science-backed articles on nail health, shapes, and color theory.",
  "url": "https://hairroutinegen.com/blog",
  "publisher": {
    "@type": "Organization",
    "name": "Nails Quiz",
    "logo": {
      "@type": "ImageObject",
      "url": "/logo.png"
    }
  },
  "blogPost": blogPosts.filter(p => p.slug).map(post => ({
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.date,
    "url": `https://hairroutinegen.com${post.slug}`
  }))
};

const Blog = () => {
  return (
    <>
      <Helmet>
        <title>Nail Care Blog: Expert Tips, Guides & Science-Backed Advice</title>
        <meta name="description" content="Explore expert nail care articles covering nail health, shapes, color matching, and seasonal care. Start your nail transformation today!" />
        <meta name="keywords" content="nail care blog, nail tips, nail shape guide, nail health, french manicure, nail color matching" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href="https://hairroutinegen.com/blog" />
        
        <meta property="og:title" content="Nail Care Blog: Expert Tips & Science-Backed Advice" />
        <meta property="og:description" content="Explore expert nail care articles covering nail health, shapes, color matching, and seasonal care for all nail types." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://hairroutinegen.com/blog" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nail Care Blog" />
        <meta name="twitter:description" content="Expert nail care tips, guides, and advice for healthy nails." />
        
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen bg-white py-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10 space-y-3"
          >
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Nail Care <span className="bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">Blog</span>
            </h1>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto">
              Science-backed tips, expert guides, and proven techniques for healthier nails
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-medium">Nail Science</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">Style Guide</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Tutorials</span>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">Expert Tips</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl overflow-hidden shadow-xl">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto min-h-[300px]">
                  <img 
                    src={blogPosts[0].image}
                    alt="Understanding hair porosity - featured article about hair care science"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex gap-2 mb-4">
                    <span className="px-4 py-2 bg-green-500 text-white rounded-full text-sm font-semibold">
                      Featured
                    </span>
                    <span className="px-4 py-2 bg-yellow-400 text-gray-800 rounded-full text-sm font-semibold flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      {blogPosts[0].wordCount} words
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(blogPosts[0].date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {blogPosts[0].readTime}
                    </span>
                  </div>
                  <Link to={blogPosts[0].slug}>
                    <Button className="bg-gradient-to-r from-green-500 to-yellow-400 hover:from-green-600 hover:to-yellow-500 text-white font-semibold w-fit">
                      Read Complete Guide
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                  {!post.slug && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="px-4 py-2 bg-white/90 text-gray-800 rounded-full text-sm font-semibold">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {post.category}
                    </span>
                    {post.slug && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        {post.wordCount} words
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 pt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </span>
                  </div>
                  {post.slug ? (
                    <Link to={post.slug}>
                      <Button
                        variant="outline"
                        className="w-full border-2 border-green-500 text-green-600 hover:bg-green-50 font-semibold"
                      >
                        Read Full Article
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full border-2 border-gray-300 text-gray-400 cursor-not-allowed font-semibold"
                      disabled
                    >
                      Coming Soon
                    </Button>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-white border-2 border-gray-200 rounded-2xl p-8 text-center"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Popular Topics</h2>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/blog/nail-shape-chart" className="px-4 py-2 bg-gray-100 hover:bg-pink-100 text-gray-700 hover:text-pink-700 rounded-full text-sm font-medium transition-colors">
                Nail Shape Chart
              </Link>
              <Link to="/blog/how-to-shape-almond-nails" className="px-4 py-2 bg-gray-100 hover:bg-pink-100 text-gray-700 hover:text-pink-700 rounded-full text-sm font-medium transition-colors">
                Almond Nail Shaping
              </Link>
              <Link to="/blog/nail-color-matching-guide" className="px-4 py-2 bg-gray-100 hover:bg-pink-100 text-gray-700 hover:text-pink-700 rounded-full text-sm font-medium transition-colors">
                Color Matching
              </Link>
              <Link to="/blog/what-are-pink-and-white-nails" className="px-4 py-2 bg-gray-100 hover:bg-pink-100 text-gray-700 hover:text-pink-700 rounded-full text-sm font-medium transition-colors">
                Pink & White Nails
              </Link>
              <Link to="/blog/nail-health-guide" className="px-4 py-2 bg-gray-100 hover:bg-pink-100 text-gray-700 hover:text-pink-700 rounded-full text-sm font-medium transition-colors">
                Nail Health Tips
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-gradient-to-r from-pink-500 to-purple-400 rounded-2xl p-8 md:p-12 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">Get Your Personalized Nail Care Routine</h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Skip the guesswork! Take our 2-minute quiz to discover the perfect routine, colors, and shapes for your unique nails.
            </p>
            <Link to="/quiz">
              <Button className="bg-white text-pink-600 hover:bg-gray-100 font-semibold px-8 py-3">
                Start Free Nail Quiz
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Blog;