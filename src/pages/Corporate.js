import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  FileText, 
  CheckCircle, 
  Clock, 
  Users, 
  Shield,
  ArrowRight,
  Star,
  TrendingUp,
  Award,
  Zap,
  Target,
  Globe,
  Briefcase,
  Calculator
} from 'lucide-react';

const Corporate = () => {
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

  const services = [
    {
      icon: Building2,
      title: 'CAC Registration',
      description: 'Complete company registration with the Corporate Affairs Commission',
      features: [
        'Business Name Reservation',
        'Certificate of Incorporation',
        'Memorandum & Articles of Association',
        'Tax Identification Number (TIN)',
        'Corporate Affairs Commission Certificate'
      ],
      duration: '5-10 Business Days',
      price: 'From ₦50,000'
    },
    {
      icon: Users,
      title: 'Company Formation',
      description: 'Professional assistance in forming various types of business entities',
      features: [
        'Private Limited Company (LTD)',
        'Public Limited Company (PLC)',
        'Business Name Registration',
        'Partnership Registration',
        'Sole Proprietorship Setup'
      ],
      duration: '3-7 Business Days',
      price: 'From ₦35,000'
    },
    {
      icon: Calculator,
      title: 'Share Capital Management',
      description: 'Expert guidance on share capital requirements and documentation',
      features: [
        'Share Capital Assessment',
        'Share Certificate Preparation',
        'Shareholders Agreement',
        'Capital Structure Planning',
        'Regulatory Compliance'
      ],
      duration: '2-5 Business Days',
      price: 'From ₦25,000'
    },
    {
      icon: Globe,
      title: 'Foreign Company Registration',
      description: 'Specialized services for foreign nationals and companies',
      features: [
        'Foreign Company Registration',
        'Expatriate Quota Application',
        'Business Permit Processing',
        'NIPC Registration',
        'Immigration Documentation'
      ],
      duration: '10-15 Business Days',
      price: 'From ₦150,000'
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Legal Protection',
      description: 'Full legal protection and compliance with Nigerian corporate laws'
    },
    {
      icon: Clock,
      title: 'Fast Processing',
      description: 'Expedited processing times with our established relationships'
    },
    {
      icon: CheckCircle,
      title: '100% Success Rate',
      description: 'Guaranteed successful registration with proper documentation'
    },
    {
      icon: Award,
      title: 'Expert Guidance',
      description: 'Professional consultants with deep industry knowledge'
    }
  ];

  const requirements = [
    'Valid means of identification (National ID, Passport, Driver\'s License)',
    'Passport photographs of directors and shareholders',
    'Business name and proposed activities',
    'Registered office address in Nigeria',
    'Share capital amount and structure',
    'Directors and shareholders information',
    'Memorandum and Articles of Association'
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'Initial consultation to understand your business needs and requirements'
    },
    {
      step: '02',
      title: 'Documentation',
      description: 'Preparation and verification of all required documents'
    },
    {
      step: '03',
      title: 'Application',
      description: 'Submission of application to CAC with proper documentation'
    },
    {
      step: '04',
      title: 'Processing',
      description: 'Monitoring and follow-up on application status'
    },
    {
      step: '05',
      title: 'Completion',
      description: 'Collection and delivery of registration certificates'
    }
  ];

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
                <Building2 className="w-4 h-4 mr-2" />
                Corporate Services
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6"
            >
              Corporate Formation &
              <span className="block text-gradient">Registration Services</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl text-secondary-600 mb-8 max-w-3xl mx-auto"
            >
              Professional corporate registration and formation services in Nigeria. From CAC registration to foreign company setup, we handle all aspects of your business incorporation needs.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Corporate Services
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Comprehensive corporate solutions tailored to your business needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card p-8"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-secondary-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-secondary-600 mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-center space-x-4 mb-4 text-sm">
                      <span className="flex items-center text-primary-600">
                        <Clock className="w-4 h-4 mr-1" />
                        {service.duration}
                      </span>
                      <span className="flex items-center text-secondary-600">
                        <Calculator className="w-4 h-4 mr-1" />
                        {service.price}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center text-secondary-600 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary-600 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Why Choose Our Corporate Services?
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Experience the advantages of working with Nigeria's leading corporate consultants
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-secondary-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-secondary-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Registration Process
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Simple, transparent, and efficient process from start to finish
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center relative"
              >
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-primary-200 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-secondary-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-secondary-600 text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-gradient-to-br from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
                Required Documents
              </h2>
              <p className="text-lg text-secondary-600 mb-8">
                Ensure you have all necessary documents ready for a smooth registration process
              </p>
              <ul className="space-y-4">
                {requirements.map((requirement, index) => (
                  <motion.li
                    key={requirement}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <span className="text-secondary-700">{requirement}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card p-8"
            >
              <div className="text-center">
                                 <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full flex items-center justify-center mx-auto mb-6">
                   <FileText className="w-10 h-10 text-white" />
                 </div>
                <h3 className="text-2xl font-bold text-secondary-900 mb-4">
                  Need Help with Documentation?
                </h3>
                <p className="text-secondary-600 mb-6">
                  Our expert team can help you prepare and verify all required documents for a successful registration.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary"
                >
                  Get Expert Help
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Register Your Company?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Start your business journey with professional corporate registration services. Get started today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 hover:bg-secondary-50 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg"
              >
                Start Registration
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Corporate;
