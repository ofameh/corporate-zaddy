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
  Globe,
  Calculator,
  Award,
  Mail,
  MessageCircle
} from 'lucide-react';

const Services = () => {
  const serviceCategories = [
    {
      title: 'Business Formation & Registration',
      services: [
        'Business Name & Company (Ltd) Registration',
        'NGO Registration',
        'Upgrade from Business Name to Limited Liability Company',
        'Trademark Search & Registration',
        'Export License Registration',
        'TIN Application',
        'NAFDAC & Special Permits',
        'Post-Incorporation Filings'
      ]
    },
    {
      title: 'Compliance Certificates & Regulatory Filings',
      services: [
        'CAC Annual Returns Filing',
        'FIRS Tax Clearance Certificate',
        'PENCOM Compliance Certificate',
        'NSITF Compliance Certificate',
        'ITF Compliance Certificate',
        'SCUML/EFCC Registration',
        'BPP Vendor Registration',
        'Nigerian Communications Commission (NCC) Licensing',
        'NAFDAC, SON, and Other Sectoral Licences'
      ]
    },
    {
      title: 'Business Documentation & Corporate Branding',
      services: [
        'Business Plans & Proposal Writing',
        'Company Profiles & Pitch Decks',
        'Corporate Policy Drafting (HR Policy, Code of Conduct, etc.)',
        'Memorandum & Articles of Association',
        'Office Templates (Invoices, Letterheads, MOUs, NDAs)',
        'Government & Corporate Bidding Support',
        'Vendor Registration with MDAs',
        'Tender/Bid Packaging',
        'Due Diligence Support',
        'Grant Application Advisory'
      ]
    },
    {
      title: 'Financial & Business Support Services',
      services: [
        'Financial Statement Preparation from Bank Statements',
        'SME Advisory (Bookkeeping, Payroll Setup, Business Budgeting)',
        'Business Growth Strategy Sessions'
      ]
    }
  ];

  const stats = [
    { number: '2000+', label: 'Clients Served' },
    { number: '5000+', label: 'Gigs Completed' },
    { number: '5+', label: 'Years Experience' },
    { number: '100%', label: 'Professional Team' }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto leading-relaxed"
          >
            We are a CAC-accredited corporate consulting firm in Nigeria, and we help entrepreneurs, SMEs, Companies, NGO, and professionals set up and grow their businesses on the right trajectory — with full regulatory compliance and strategic support.
          </motion.p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Tap into our wide range of professional services:
            </p>
          </motion.div>

          <div className="space-y-12">
            {serviceCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8"
              >
                <h3 className="text-2xl font-bold text-secondary-900 mb-6 flex items-center">
                  <Building2 className="w-8 h-8 text-primary-600 mr-3" />
                  {category.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.services.map((service, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-secondary-700">{service}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-secondary-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
              Why Choose Us?
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto mb-8">
              We bring professionalism, speed, and simplicity to your doorstep — whether you're registering a business or navigating complex regulatory frameworks.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-secondary-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-lg text-secondary-600 mb-6">
              Friendly, knowledgeable and responsive team of professionals
            </p>
            <Link to="/faqs" className="text-primary-600 hover:text-primary-700 font-medium">
              For more information, visit our FAQS page →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's help you navigate the corporate ecosystem
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Contact us today to get started
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-8">
              <motion.a
                href="mailto:Admin@corporatezaddy.ng"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center bg-white text-primary-600 hover:bg-secondary-50 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg"
              >
                <Mail className="w-5 h-5 mr-2" />
                Admin@corporatezaddy.ng
              </motion.a>
              
              <motion.a
                href="https://wa.me/+2348066108299"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp @ +2348066108299
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
