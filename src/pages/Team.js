import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Award, 
  Star,
  Building2,
  Shield,
  CheckCircle,
  Briefcase,
  BookOpen,
  Globe,
  Target,
  Heart,
  Zap
} from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: "Benjamin Targba",
      role: "Founder & Lead Consultant",
      description: "Corporate strategist, SEO nerd, and web design lover. Helps businesses get structure, visibility, and results",
      icon: Briefcase,
      color: "from-primary-600 to-primary-800"
    },
    {
      name: "Our Accountants",
      role: "Compliance & Financial Experts",
      description: "They make sure your numbers are right, your taxes are smart, and your business stays audit-ready all year round.",
      icon: BookOpen,
      color: "from-green-600 to-green-800"
    },
    {
      name: "Our Legal Team",
      role: "Business Lawyers",
      description: "They handle all the legal details — from the deed of agreement, resolutions, to regulatory filings and legal advice.",
      icon: Shield,
      color: "from-blue-600 to-blue-800"
    },
    {
      name: "Our Entrepreneurs-in-Residence",
      role: "Real Business Minds",
      description: "With real-life startup and scale-up experience, they provide the mentorship, strategy, and support that theory can't teach.",
      icon: Target,
      color: "from-purple-600 to-purple-800"
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion for Growth",
      description: "We're driven by helping brands in Nigeria grow the right way"
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Combining legal insight, financial precision, and entrepreneurial drive"
    },
    {
      icon: Globe,
      title: "Reliability",
      description: "End-to-end support for startups, SMEs, and forward-thinking founders"
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "United by one mission: to make doing business in Nigeria easier, smarter, and fully compliant"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Team
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto leading-relaxed">
              Meet the experts behind Corporate Zaddy - your trusted partners in corporate success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-secondary-700 leading-relaxed">
                <p>
                  CorporateZaddy.ng was founded by <strong>Benjamin Targba</strong>, a visionary consultant with over 5 years of experience in corporate services, blogging, SEO, web design, and accounting.
                </p>
                <p>
                  With a passion for helping brands in Nigeria grow the right way, Benjamin built Corporate Zaddy as a subsidiary of Legacy Benjamin Consult as a bridge between great ideas and proper corporate structure.
                </p>
                <p>
                  But Corporate Zaddy isn't just a one-man show. Behind the scenes is a powerful team of accountants, lawyers, and seasoned entrepreneurs — all bringing years of hands-on experience to the table.
                </p>
                <p>
                  From CAC registration and regulatory compliance to strategic business advice and digital solutions, we are united by one mission: to make doing business in Nigeria easier, smarter, and fully compliant.
                </p>
              </div>
            </motion.div>

                         <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="text-center"
             >
               <div className="bg-gradient-to-br from-secondary-50 to-white rounded-2xl p-8 shadow-lg">
                 <div className="w-48 h-48 rounded-full overflow-hidden mx-auto mb-6 shadow-lg">
                   <img 
                     src="/benjamin-tarba.webp" 
                     alt="Benjamin Targba - Founder of Corporate Zaddy" 
                     className="w-full h-full object-cover"
                   />
                 </div>
                 <h3 className="text-2xl font-bold text-secondary-900 mb-2">
                   Benjamin Targba
                 </h3>
                 <p className="text-primary-600 font-medium mb-2">
                   Founder & Lead Consultant
                 </p>
                 <p className="text-secondary-600">
                   Corporate strategist, SEO nerd, and web design lover
                 </p>
               </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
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
              Meet Our Team
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Together, we combine legal insight, financial precision, and entrepreneurial drive to deliver reliable, end-to-end support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-8 border border-secondary-200 hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <member.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-secondary-900 text-center mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-600 text-center font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-secondary-600 text-center leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              Our Values
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              At CorporateZaddy.ng, we don't just register businesses — we empower them to thrive.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-secondary-600 text-sm leading-relaxed">
                  {value.description}
                </p>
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
              Ready to Work With Our Team?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Let our expert team handle your CAC registration, licensing, and compliance needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:Admin@corporatezaddy.ng"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 hover:bg-secondary-50 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg"
              >
                Get Started Today
              </motion.a>
                             <motion.a
                 href="https://wa.me/+2348066108299"
                 target="_blank"
                 rel="noopener noreferrer"
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-4 px-8 rounded-lg transition-colors duration-300 text-lg"
               >
                 Contact Us
               </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Team;
