import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  Shield,
  ArrowRight,
  Star,
  Award,
  Zap,
  Target,
  Globe,
  Briefcase,
  Calculator,
  DocumentText,
  CreditCard,
  Truck,
  Users,
  Building2
} from 'lucide-react';

const License = () => {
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

  const licenses = [
    {
      icon: CreditCard,
      title: 'Money Lending License',
      description: 'Complete assistance for obtaining money lending company licenses in Nigeria',
      features: [
        'Application Processing',
        'Documentation Preparation',
        'Regulatory Compliance',
        'License Renewal Services',
        'Compliance Monitoring'
      ],
      requirements: [
        'Minimum capital requirement of ₦20 million',
        'Clean criminal record certificate',
        'Bank reference letter',
        'Business plan and feasibility study',
        'Corporate Affairs Commission registration'
      ],
      duration: '30-45 Business Days',
      price: 'From ₦500,000'
    },
    {
      icon: Building2,
      title: 'NIPC License',
      description: 'Nigerian Investment Promotion Commission registration for foreign investors',
      features: [
        'NIPC Registration',
        'Investment Certificate',
        'Foreign Exchange Approval',
        'Tax Incentives Application',
        'Investment Monitoring'
      ],
      requirements: [
        'Minimum investment of $100,000',
        'Business plan and feasibility study',
        'Certificate of incorporation',
        'Memorandum and Articles of Association',
        'Bank reference letter'
      ],
      duration: '15-25 Business Days',
      price: 'From ₦300,000'
    },
    {
      icon: Truck,
      title: 'Courier License',
      description: 'Professional courier and logistics license application services',
      features: [
        'License Application Processing',
        'Documentation Preparation',
        'Regulatory Compliance',
        'Operational Guidelines',
        'License Renewal'
      ],
      requirements: [
        'Minimum capital requirement of ₦10 million',
        'Operational vehicles and equipment',
        'Insurance coverage',
        'Security bond',
        'Operational manual'
      ],
      duration: '20-30 Business Days',
      price: 'From ₦250,000'
    },
    {
      icon: Users,
      title: 'Expatriate Quota',
      description: 'Expatriate quota and business permit services for foreign nationals',
      features: [
        'Quota Application Processing',
        'Business Permit Application',
        'Work Permit Assistance',
        'Immigration Documentation',
        'Compliance Monitoring'
      ],
      requirements: [
        'Certificate of incorporation',
        'Memorandum and Articles of Association',
        'Job description and requirements',
        'Educational qualifications',
        'Work experience certificates'
      ],
      duration: '25-35 Business Days',
      price: 'From ₦400,000'
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Regulatory Compliance',
      description: 'Ensure full compliance with Nigerian regulatory requirements'
    },
    {
      icon: Clock,
      title: 'Fast Processing',
      description: 'Expedited processing with established government relationships'
    },
    {
      icon: CheckCircle,
      title: 'High Success Rate',
      description: 'Proven track record of successful license applications'
    },
    {
      icon: Award,
      title: 'Expert Guidance',
      description: 'Professional consultants with deep regulatory knowledge'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Assessment',
      description: 'Evaluate your business requirements and license needs'
    },
    {
      step: '02',
      title: 'Documentation',
      description: 'Prepare and verify all required documents and forms'
    },
    {
      step: '03',
      title: 'Application',
      description: 'Submit application to relevant regulatory authorities'
    },
    {
      step: '04',
      title: 'Follow-up',
      description: 'Monitor application status and handle queries'
    },
    {
      step: '05',
      title: 'Approval',
      description: 'Receive license and provide compliance guidance'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-secondary-50 to-white overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            animate={{
              rotate: -360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-primary-200 to-primary-400 rounded-full opacity-20"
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
                <FileText className="w-4 h-4 mr-2" />
                License Services
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6"
            >
              Business License &
              <span className="block text-gradient">Permit Services</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl text-secondary-600 mb-8 max-w-3xl mx-auto"
            >
              Professional assistance for obtaining various business licenses and permits in Nigeria. From money lending licenses to expatriate quotas, we handle all regulatory requirements.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Licenses Section */}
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
              Available Licenses
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Comprehensive license application services for various business types
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {licenses.map((license, index) => (
              <motion.div
                key={license.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card p-8"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <license.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-secondary-900 mb-2">
                      {license.title}
                    </h3>
                    <p className="text-secondary-600 mb-4">
                      {license.description}
                    </p>
                    <div className="flex items-center space-x-4 mb-4 text-sm">
                      <span className="flex items-center text-primary-600">
                        <Clock className="w-4 h-4 mr-1" />
                        {license.duration}
                      </span>
                      <span className="flex items-center text-secondary-600">
                        <Calculator className="w-4 h-4 mr-1" />
                        {license.price}
                      </span>
                    </div>
                    <div className="mb-4">
                      <h4 className="font-semibold text-secondary-900 mb-2">Services Include:</h4>
                      <ul className="space-y-1">
                        {license.features.map((feature) => (
                          <li key={feature} className="flex items-center text-secondary-600 text-sm">
                            <CheckCircle className="w-4 h-4 text-primary-600 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-secondary-900 mb-2">Requirements:</h4>
                      <ul className="space-y-1">
                        {license.requirements.map((requirement) => (
                          <li key={requirement} className="flex items-start text-secondary-600 text-sm">
                            <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            {requirement}
                          </li>
                        ))}
                      </ul>
                    </div>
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
              Why Choose Our License Services?
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Experience the advantages of working with Nigeria's leading license consultants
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
              Our Application Process
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Simple, transparent, and efficient process from application to approval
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
              Ready to Get Your Business License?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Let us handle the complexities of license applications while you focus on your business operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 hover:bg-secondary-50 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg"
              >
                Apply for License
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg"
              >
                Get Consultation
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default License;
