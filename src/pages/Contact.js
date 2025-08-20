import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle,
  Building2,
  Shield,
  FileText
} from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'Admin@corporatezaddy.ng',
      link: 'mailto:Admin@corporatezaddy.ng',
      description: 'Send us an email anytime'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+234 806 610 8299',
      link: 'tel:+2348066108299',
      description: 'Call us during business hours'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+234 806 610 8299',
      link: 'https://wa.me/+2348066108299',
      description: 'Quick responses via WhatsApp'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Mon - Fri: 9AM - 6PM',
      link: null,
      description: 'WAT (West African Time)'
    }
  ];

  const services = [
    {
      icon: Building2,
      title: 'Company Formation',
      description: 'CAC registration and business incorporation'
    },
    {
      icon: Shield,
      title: 'Corporate Compliance',
      description: 'Regulatory compliance and annual returns'
    },
    {
      icon: FileText,
      title: 'License Applications',
      description: 'Business licenses and permits'
    }
  ];

  return (
    <div className="min-h-screen">
             {/* Hero Section */}
       <section className="relative pt-32 pb-12 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to start your business journey? Our expert team is here to help you with 
              CAC registration, licensing, and compliance needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ContactForm
                formId="mdkdvrgy"
                title="Send us a Message"
                description="Fill out the form below and we'll get back to you within 24 hours."
                fields={['name', 'email', 'phone', 'company', 'service', 'message']}
                submitText="Send Message"
              />
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Contact Information
                </h2>
                <p className="text-gray-600 mb-8">
                  Reach out to us through any of these channels. We're here to help you 
                  navigate the complexities of business registration and compliance.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
                  >
                    <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {info.title}
                      </h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          target={info.title === 'WhatsApp' ? '_blank' : undefined}
                          rel={info.title === 'WhatsApp' ? 'noopener noreferrer' : undefined}
                          className="text-gray-600 hover:text-black transition-colors duration-200 block"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-600">{info.value}</p>
                      )}
                      <p className="text-sm text-gray-500 mt-1">
                        {info.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Services Overview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-12"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Our Services
                </h3>
                <div className="space-y-4">
                  {services.map((service, index) => (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <service.icon className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {service.title}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {service.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

             {/* FAQ Section */}
       <section className="py-20 bg-gray-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <motion.div
             initial={{ opacity: 0, y: 50 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
             className="text-center mb-16"
           >
             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
               Frequently Asked Questions
             </h2>
             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
               Get quick answers to common questions about our services and processes.
             </p>
           </motion.div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="bg-white p-8 rounded-xl shadow-sm border border-gray-200"
             >
               <h3 className="text-xl font-semibold text-gray-900 mb-4">
                 How long does CAC registration take?
               </h3>
               <p className="text-gray-600">
                 CAC registration for business names and companies takes 5 to 7 days. Limited by guarantee takes 3 months, and NGO registration takes 4 to 5 weeks.
               </p>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.3 }}
               className="bg-white p-8 rounded-xl shadow-sm border border-gray-200"
             >
               <h3 className="text-xl font-semibold text-gray-900 mb-4">
                 Can foreigners register a company in Nigeria?
               </h3>
               <p className="text-gray-600">
                 Yes. Registration of companies with foreign participation requires ₦100,000,000 (100 million) shares. Registration cost is ₦3,000,000 at Legacy Benjamin Consult.
               </p>
             </motion.div>
           </div>

           {/* View All FAQs Link */}
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.4 }}
             className="text-center"
           >
             <motion.a
               href="/faqs"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="inline-flex items-center text-gray-900 hover:text-black font-medium py-3 px-8 rounded-lg border-2 border-gray-300 hover:border-black transition-all duration-300"
             >
               View All FAQs
               <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
               </svg>
             </motion.a>
           </motion.div>
         </div>
       </section>
    </div>
  );
};

export default Contact;
