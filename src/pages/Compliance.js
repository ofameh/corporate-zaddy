import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  CheckCircle, 
  Clock, 
  FileText,
  Award,
  Users,
  Calendar,
  AlertTriangle,
  TrendingUp,
  Building2
} from 'lucide-react';

const Compliance = () => {
  const services = [
    {
      icon: FileText,
      title: 'Annual Returns Filing',
      description: 'Timely filing of annual returns with CAC to maintain compliance',
      features: ['Annual Returns Preparation', 'CAC Filing', 'Compliance Monitoring', 'Documentation Management']
    },
    {
      icon: Users,
      title: 'Board Resolutions',
      description: 'Professional drafting and filing of board resolutions',
      features: ['Resolution Drafting', 'Board Meeting Minutes', 'Regulatory Filing', 'Compliance Verification']
    },
    {
      icon: Calendar,
      title: 'Regulatory Filings',
      description: 'Comprehensive regulatory filing services for all compliance requirements',
      features: ['Tax Filings', 'Regulatory Reports', 'Compliance Monitoring', 'Deadline Management']
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-20 bg-gradient-to-br from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6">
              Corporate Compliance
              <span className="block text-gradient">Services</span>
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Ensure your business meets all regulatory requirements and stays compliant with Nigerian corporate laws.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-8"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-secondary-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-secondary-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-secondary-600">
                      <CheckCircle className="w-4 h-4 text-primary-600 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Compliance;
