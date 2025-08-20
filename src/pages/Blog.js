import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight,
  Search,
  Calendar,
  User,
  Tag,
  Mail,
  Send,
  CheckCircle
} from 'lucide-react';
import MailchimpForm from '../components/MailchimpForm';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Function to automatically set the most recent post as featured
  const getBlogPostsWithAutoFeatured = () => {
    const posts = [
    {
      id: 1,
      title: 'CAC Share Capital List in Nigeria: PDF File',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 26, 2025',
      excerpt: 'CAC share capital is a big issue when it comes to registrations. This is because the cost of registering any company depends on the designated share capital assigned to it. In this guide, we will understand the CAC share capital list in Nigeria and how you can download the PDF file.',
      content: 'Full article content here...',
      readTime: '8 min read',
      featured: true
    },
    {
      id: 3,
      title: 'Business Opportunities for Nigerians in Diaspora: High ROI',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 24, 2025',
      excerpt: 'If you are a Nigerian living in a foreign land, investing in your country shouldn\'t be a matter of choice; it is a necessity. In this guide, we will explore some business and investment opportunities with high returns for Nigerians living in diaspora.',
      content: 'Full article content here...',
      readTime: '12 min read',
      featured: false
    },
    {
      id: 4,
      title: 'Get Money Lending Company License Online in Nigeria',
      category: 'License',
      author: 'CorporateZaddy',
      date: 'July 21, 2025',
      excerpt: 'If you are looking forward to starting a finance company, this guide will walk you through the process of securing an online money lending company license in Nigeria with the relevant regulatory bodies.',
      content: 'Full article content here...',
      readTime: '10 min read',
      featured: false
    },
    {
      id: 2,
      title: 'Nigerians in Diaspora WhatsApp Group 2025',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 20, 2025',
      excerpt: 'One common feeling with Nigerians living overseas is the feeling of loneliness and not being able to connect with people like we do back here at home.',
      content: 'Full article content here...',
      readTime: '5 min read',
      featured: false
    },
    {
      id: 5,
      title: 'NIPC License Registration Requirements in Nigeria and Cost',
      category: 'License',
      author: 'CorporateZaddy',
      date: 'July 20, 2025',
      excerpt: 'The Nigerian Investment Promotion Commission is one key agency in Nigeria that regulates foreign nationals willing to invest in Nigeria. In this guide, I will walk you through the procedural requirements for NIPC registration and the cost of getting a license in Nigeria.',
      content: 'Full article content here...',
      readTime: '9 min read',
      featured: false
    },
    {
      id: 6,
      title: 'Cost Requirements for Expatriate Quota & Business Permit Nigeria',
      category: 'License',
      author: 'CorporateZaddy',
      date: 'July 19, 2025',
      excerpt: 'If you registered a company with CAC as a foreigner, or you have the intention of doing it soon, one of the post-registration compliances you need is the expatriate quota. In this guide, you will discover the cost and requirements for expatriate quota and business permit in Nigeria.',
      content: 'Full article content here...',
      readTime: '11 min read',
      featured: false
    },
    {
      id: 7,
      title: 'CAC Registration for Foreign Companies in Nigeria',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 19, 2025',
      excerpt: 'Are you a foreign national looking to establish an LLC in Nigeria? This article will walk you through every step and the requirements you need for an effective and successful CAC registration for foreign companies in Nigeria without hassle.',
      content: 'Full article content here...',
      readTime: '10 min read',
      featured: false
    },
    {
      id: 8,
      title: 'What is CAC Business Commencement Date in Nigeria?',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 17, 2025',
      excerpt: 'Choosing the right business commencement date during CAC registration is one input that many CAC agents always struggle to get it right.',
      content: 'Full article content here...',
      readTime: '7 min read',
      featured: false
    },
    {
      id: 9,
      title: 'How To Get Courier License in Nigeria: Cost, Requirements',
      category: 'License',
      author: 'CorporateZaddy',
      date: 'July 11, 2025',
      excerpt: 'A courier license is a mandatory license required by companies that engage in logistics services. If you inquire about forming a logistics company, then getting this license should be paramount.',
      content: 'Full article content here...',
      readTime: '8 min read',
      featured: false
    },
    {
      id: 10,
      title: 'Draft Company Board Resolution For CAC',
      category: 'Compliance',
      author: 'CorporateZaddy',
      date: 'July 3, 2025',
      excerpt: 'The Corporate Affairs Commission (CAC) requires companies and NGOs to do a well-prepared board resolution when making post-application filings. In this guide, I will walk you through a sample draft of a company board resolution for CAC filings.',
      content: 'Full article content here...',
      readTime: '6 min read',
      featured: false
    },
    {
      id: 16,
      title: 'How To Pay CAC ₦150 Late Registration Fee',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 3, 2025',
      excerpt: 'If you are struggling with getting your CAC registration approved and the timeframe has elapsed, this article will walk a process you can pay the CAC ₦150 late registration fee online.',
      content: 'Full article content here...',
      readTime: '8 min read',
      featured: false
    },
    {
      id: 11,
      title: 'How To Recover Lost CAC Documents: CTC Request 2025',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 2, 2025',
      excerpt: 'Losing out on CAC documents is a very common issue we experience as consultants. In this guide, I will walk through how to recover lost CAC documents the right way via CTC.',
      content: 'Full article content here...',
      readTime: '9 min read',
      featured: false
    },
    {
      id: 12,
      title: 'CAC Customer Care Contact: Updated Info 2025',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 2, 2025',
      excerpt: 'Getting CAC customer care contact as a consultant or agent will be so instrumental towards the success of your registration of companies and post-filings.',
      content: 'Full article content here...',
      readTime: '7 min read',
      featured: false
    },
    {
      id: 13,
      title: 'How To Get DUNS Number in Nigeria: Online Registration',
      category: 'Compliance',
      author: 'CorporateZaddy',
      date: 'June 24, 2025',
      excerpt: 'Dun & Bradstreet (DUNS) is an important 9 identification number required for some certain types of companies that wants to explore international markets. In this article, we will be looking at how to register and get a DUNS number online in Nigeria.',
      content: 'Full article content here...',
      readTime: '11 min read',
      featured: false
    },
    {
      id: 17,
      title: 'Guide to Split and Allot Company Shares On CAC Online',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'June 29, 2025',
      excerpt: 'The statement of issued share capital and share allotment is a critical area of company registration that even CAC-accredited agents, who are practising lawyers, often struggle to get right.',
      content: 'Full article content here...',
      readTime: '12 min read',
      featured: false
    },
    {
      id: 18,
      title: 'List of Registered Companies in Nigeria With CAC 2025',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'June 28, 2025',
      excerpt: 'One of CAC\'s primary duties is to administer CAMA 2020, a source of company law in Nigeria. CAMA also allows CAC to establish and maintain a company registry across the 36 states in Nigeria.',
      content: 'Full article content here...',
      readTime: '10 min read',
      featured: false
    },
    {
      id: 19,
      title: 'Upgrade from Business Name to Limited Liability Company',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'June 27, 2025',
      excerpt: 'There is a tendency for startups that lack strong financing backing to register a business name with the hope of converting it into a company in the future.',
      content: 'Full article content here...',
      readTime: '15 min read',
      featured: false
    },
    {
      id: 20,
      title: 'How To Trademark Brand Name, Logo, Slogan in Nigeria',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'June 17, 2025',
      excerpt: 'A trademark gives brands exclusive rights to their intellectual property. Trademarking your brand name or logo, or slogan in Nigeria helps you to stay ahead of the competition.',
      content: 'Full article content here...',
      readTime: '12 min read',
      featured: false
    },
    {
      id: 21,
      title: 'Avoid These 5 Costly CAC Registration Mistakes',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'June 6, 2025',
      excerpt: 'Recently, Facebook and Instagram have been littered with CAC adverts. Almost everybody in Nigeria is now doing CAC registration or selling courses. But before you proceed with that registration, consider these 5 costly CAC registration mistakes you must try to avoid before proceeding with any registration.',
      content: 'Full article content here...',
      readTime: '8 min read',
      featured: false
    },
    {
      id: 22,
      title: 'Export License Registration in Nigeria (NEPC): Cost 2025',
      category: 'License',
      author: 'CorporateZaddy',
      date: 'June 6, 2025',
      excerpt: 'The Export license registration in Nigeria is a key requirement for all exporters of various kinds of products that are excluded from Oil and Gas.',
      content: 'Full article content here...',
      readTime: '10 min read',
      featured: false
    },
    {
      id: 23,
      title: 'How To File Company Annual Returns With CAC Online',
      category: 'Compliance',
      author: 'CorporateZaddy',
      date: 'May 27, 2025',
      excerpt: 'Annual returns is a statutory requirement for every registered business name, company or NGO in Nigeria. This article will walk you through how to file annual returns for a company with CAC online and the cost implications.',
      content: 'Full article content here...',
      readTime: '12 min read',
      featured: false
    },
    {
      id: 24,
      title: 'Trusted CAC Accredited Agents in Lagos, Abuja 2025',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'May 26, 2025',
      excerpt: 'Are you a business owner intending to get legal documentation very soon? In this article, you will discover some of the most trusted CAC accredited agents in Lagos, Abuja and Nigeria at large for your corporate needs.',
      content: 'Full article content here...',
      readTime: '8 min read',
      featured: false
    },
    {
      id: 14,
      title: 'Requirements for EFCC SCUML Registration 2025',
      category: ['Compliance', 'Corporate'],
      author: 'CorporateZaddy',
      date: 'September 20, 2024',
      excerpt: 'If you are a business owner and your business falls under the category that deals in large financial transactions, getting the SCUML certificate will be key in protecting your brand against legal action.',
      content: 'Full article content here...',
      readTime: '8 min read',
      featured: false
    },
    {
      id: 15,
      title: 'Regulatory Requirements for Fintechs in Nigeria',
      category: ['Corporate', 'License'],
      author: 'CorporateZaddy',
      date: 'August 26, 2024',
      excerpt: 'Navigating the terrain of financial technology in Nigeria can be a daunting endeavour, given the intricate fabric of regulatory measures woven by various governing bodies.',
      content: 'Full article content here...',
      readTime: '15 min read',
      featured: false
    }
  ];

  // Sort posts by date (newest first) and set the most recent as featured
  const sortedPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  // Set the most recent post as featured
  const postsWithFeatured = sortedPosts.map((post, index) => ({
    ...post,
    featured: index === 0 // Only the first (most recent) post is featured
  }));

  return postsWithFeatured;
};

const blogPosts = getBlogPostsWithAutoFeatured();

const categories = ['All', 'Corporate', 'License', 'Compliance'];

const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || 
                           (Array.isArray(post.category) ? post.category.includes(selectedCategory) : post.category === selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const pageVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-secondary-50 to-white overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-primary-200 to-primary-400 rounded-full opacity-20"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
                <Tag className="w-4 h-4 mr-2" />
                Corporate Insights
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6"
            >
              Latest Corporate
              <span className="block text-gradient">Insights & News</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl text-secondary-600 mb-8 max-w-3xl mx-auto"
            >
              Stay updated with the latest corporate news, regulatory changes, and expert insights on business formation, licensing, and compliance in Nigeria.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {filteredPosts.length > 0 && filteredPosts[0]?.featured && (
        <section className="py-16 bg-gradient-to-br from-primary-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card p-8 lg:p-12"
            >
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full">
                  Featured Article
                </span>
                {Array.isArray(filteredPosts[0].category) ? (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {filteredPosts[0].category.map((cat, index) => (
                      <span key={index} className="inline-block px-3 py-1 bg-secondary-100 text-secondary-700 text-sm font-medium rounded-full">
                        {cat}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="inline-block px-3 py-1 bg-secondary-100 text-secondary-700 text-sm font-medium rounded-full ml-2">
                    {filteredPosts[0].category}
                  </span>
                )}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                {filteredPosts[0].title}
              </h2>
              <div className="flex items-center text-sm text-secondary-500 mb-4">
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {filteredPosts[0].author}
                </span>
                <span className="mx-2">•</span>
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {filteredPosts[0].date}
                </span>
                <span className="mx-2">•</span>
                <span>{filteredPosts[0].readTime}</span>
              </div>
              <p className="text-lg text-secondary-600 mb-6">
                {filteredPosts[0].excerpt}
              </p>
              <Link
                to={`/blog/${filteredPosts[0].id}`}
                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200"
              >
                Read Full Article
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                No articles found
              </h3>
              <p className="text-secondary-600">
                Try adjusting your search terms or category filter.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card p-6"
                >
                                     <div className="mb-4">
                     {Array.isArray(post.category) ? (
                       <div className="flex flex-wrap gap-2">
                         {post.category.map((cat, index) => (
                           <span key={index} className="inline-block px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full">
                             {cat}
                           </span>
                         ))}
                       </div>
                     ) : (
                       <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full">
                         {post.category}
                       </span>
                     )}
                   </div>
                  <h3 className="text-lg font-bold text-secondary-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <div className="flex items-center text-sm text-secondary-500 mb-3">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {post.author}
                    </span>
                    <span className="mx-2">•</span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {post.date}
                    </span>
                  </div>
                  <p className="text-secondary-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-secondary-500">
                      {post.readTime}
                    </span>
                    <Link
                      to={`/blog/${post.id}`}
                      className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Stay Updated with Corporate News
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Get the latest corporate insights, regulatory updates, and expert advice delivered to your inbox.
            </p>
            
            <div className="max-w-md mx-auto">
              <MailchimpForm
                title=""
                description=""
                placeholder="Enter your email"
                submitText="Subscribe"
                variant="minimal"
                className="text-white"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
