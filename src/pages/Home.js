import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Shield, 
  FileText, 
  Users, 
  CheckCircle, 
  ArrowRight,
  Star,
  TrendingUp,
  Clock,
  Award,
  Zap,
  Target,
  ChevronRight,
  Play,
  ExternalLink
} from 'lucide-react';
import Typewriter from '../components/Typewriter';

const Home = () => {
  const heroVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const services = [
    {
      icon: Building2,
      title: 'Company Formation',
      description: 'Complete business registration and incorporation services with CAC compliance.',
      features: ['CAC Registration', 'Business Name Reservation', 'Certificate of Incorporation'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Shield,
      title: 'Corporate Compliance',
      description: 'Ensure your business meets all regulatory requirements and stays compliant.',
      features: ['Annual Returns', 'Board Resolutions', 'Regulatory Filings'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: FileText,
      title: 'License Applications',
      description: 'Professional assistance for various business licenses and permits.',
      features: ['Money Lending License', 'NIPC License', 'Courier License'],
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const features = [
    {
      icon: Users,
      title: '5+ Years Experience',
      description: 'Trusted corporate consulting with proven track record',
      color: 'text-blue-600'
    },
    {
      icon: CheckCircle,
      title: '100% Compliance',
      description: 'Guaranteed regulatory compliance and documentation',
      color: 'text-green-600'
    },
    {
      icon: Clock,
      title: 'Fast Processing',
      description: 'Quick turnaround times for all applications',
      color: 'text-orange-600'
    },
    {
      icon: Award,
      title: 'Expert Team',
      description: 'Professional consultants with deep industry knowledge',
      color: 'text-purple-600'
    }
  ];

  const stats = [
    { number: '500+', label: 'Companies Registered', icon: Building2 },
    { number: '50+', label: 'Licenses Obtained', icon: Shield },
    { number: '100%', label: 'Success Rate', icon: CheckCircle },
    { number: '24/7', label: 'Support Available', icon: Clock }
  ];

  const recentPosts = [
    {
      title: 'CAC Share Capital List in Nigeria: PDF File',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 26, 2025',
      excerpt: 'CAC share capital is a big issue when it comes to registrations. This is because the cost of registering any company depends on the designated share capital assigned to it. In this guide, we will understand the CAC share capital list in Nigeria and how you can download the PDF file.',
      link: '/blog/1'
    },
    {
      title: 'Nigerians in Diaspora WhatsApp Group 2025',
      category: 'Corporate',
      author: 'CorporateZaddy',
      date: 'July 24, 2025',
      excerpt: 'One common feeling with Nigerians living overseas is the feeling of loneliness and not being able to connect with people like we do back here at home.',
      link: '/blog/2'
    },
    {
      title: 'Get Money Lending Company License Online in Nigeria',
      category: 'License',
      author: 'CorporateZaddy',
      date: 'July 21, 2025',
      excerpt: 'If you are looking forward to starting a finance company, this guide will walk you through the process of securing an online money lending company license in Nigeria with the relevant regulatory bodies.',
      link: '/blog/3'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary-50 via-white to-primary-50">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto container-padding text-center z-10">
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium"
              >
                <Star className="w-4 h-4" />
                <span>Trusted by 500+ Companies</span>
              </motion.div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-secondary-900 leading-tight">
                Company{' '}
                <span className="text-gradient bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                  <Typewriter 
                    words={['Formation', 'Registration', 'Compliance']} 
                    delay={2000} 
                    deleteSpeed={100} 
                  />
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-secondary-600 max-w-4xl mx-auto leading-relaxed">
                Your trusted partner for CAC registration, corporate compliance, and business licensing in Nigeria. 
                <span className="font-semibold text-secondary-900"> 5+ years of excellence.</span>
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.a
                href="mailto:Admin@corporatezaddy.ng"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4 flex items-center space-x-2"
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              
                             <motion.a
                 href="https://wa.me/+2348066108299"
                 target="_blank"
                 rel="noopener noreferrer"
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="btn-outline text-lg px-8 py-4 flex items-center space-x-2"
               >
                 <span>WhatsApp Us</span>
                 <ExternalLink className="w-5 h-5" />
               </motion.a>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-8">
              <div className="flex flex-wrap justify-center items-center gap-8 text-secondary-500">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">CAC Accredited</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-500" />
                  <span className="text-sm">100% Secure</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-orange-500" />
                  <span className="text-sm">Fast Processing</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-secondary-300 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-secondary-400 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-secondary-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-secondary-600 text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gradient-to-br from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-900 mb-6">
              Our Core Services
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Comprehensive corporate solutions designed to help your business thrive in Nigeria's regulatory environment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="card card-hover p-8"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-secondary-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-secondary-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={feature} className="flex items-center space-x-2 text-secondary-700">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-900 mb-6">
              Why Choose Corporate Zaddy?
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              We combine expertise, efficiency, and excellence to deliver outstanding results for your business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-secondary-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Start Your Business Journey?
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
              Let our expert team handle your CAC registration, licensing, and compliance needs. 
              Get started today and build your business on a solid foundation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:Admin@corporatezaddy.ng"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 hover:bg-secondary-50 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg flex items-center justify-center space-x-2"
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </motion.a>
                             <motion.a
                 href="https://wa.me/+2348066108299"
                 target="_blank"
                 rel="noopener noreferrer"
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg flex items-center justify-center space-x-2"
               >
                 <span>WhatsApp Us</span>
                 <ExternalLink className="w-5 h-5" />
               </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-900 mb-6">
              Latest Insights
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Stay updated with the latest corporate news, regulatory changes, and business insights.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="card card-hover p-6"
              >
                <div className="mb-4">
                  <span className="inline-block bg-primary-100 text-primary-700 text-xs font-medium px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-secondary-900 mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-secondary-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-secondary-500">
                    {post.author && <span>By {post.author} • </span>}
                    {post.date}
                  </div>
                  <Link
                    to={post.link}
                    className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center space-x-1 group"
                  >
                    <span>Read More</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link
              to="/blog"
              className="btn-outline text-lg px-8 py-4 inline-flex items-center space-x-2"
            >
              <span>Read All Posts</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
