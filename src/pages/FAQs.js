import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [openCategory, setOpenCategory] = useState(0);

  const faqCategories = [
    {
      title: "CAC Registration FAQs",
      icon: "🏢",
      faqs: [
        {
          question: "What is CAC, and why do I need to register my business with it?",
          answer: "CAC stands for Corporate Affairs Commission. An independent Federal Government Agency saddled with the responsibility of regulating, registering, and certifying businesses in Nigeria."
        },
        {
          question: "How long does CAC registration take?",
          answer: "CAC registration for business names and companies takes 5 to 7 days. Limited by guarantee takes 3 months, and NGO registration takes 4 to 5 weeks"
        },
        {
          question: "What's the difference between a Business Name and a Limited Liability Company?",
          answer: "Business names are for small entities, while companies are for larger business operations."
        },
        {
          question: "Can I register my business myself, or do I need a CAC agent?",
          answer: "No. Always employ the services of an experienced and skilled professional like Legacy Benjamin Consult"
        },
        {
          question: "What documents are required to register a business in Nigeria?",
          answer: "ID of Proprietor/Directors or Trustee, Signature, Address"
        },
        {
          question: "I'm a Nigerian living in Diaspora. Can I still register a company in Nigeria?",
          answer: "Yes. Nigerians in diaspora can register a company and invest in Nigeria"
        }
      ]
    },
    {
      title: "Business Name Upgrade FAQs",
      icon: "📈",
      faqs: [
        {
          question: "Why should I upgrade from a Business Name to a Limited Company?",
          answer: "Companies have more advantages over a business name, e.g higher loan amounts, limited liability, proper governance structures, e.t.c"
        },
        {
          question: "What is the process for upgrading my business to a limited liability company?",
          answer: "Kindly read our full guide to upgrading from BN to RC"
        },
        {
          question: "Can I keep my current business name when upgrading?",
          answer: "No. You will have to remove the name from CAC records"
        },
        {
          question: "What is share capital, and how does it affect my company?",
          answer: "Share capital is the amount of money (interest) owned by each shareholder in a company"
        },
        {
          question: "How do I split or allot shares on the CAC portal?",
          answer: "Follow our guide to dividing and allotting company shares the right way"
        }
      ]
    },
    {
      title: "TIN & Tax Compliance FAQs",
      icon: "💰",
      faqs: [
        {
          question: "What is a TIN (Tax Identification Number)?",
          answer: "TIN is a unique 9-digit identifier number issued to each registered entity with CAC in Nigeria, as well as individuals. It is used for the payment of taxes"
        },
        {
          question: "Is TIN automatically generated after CAC registration?",
          answer: "Yes. Upon successful registration, CAC will generate a FIRS TIN on your certificate. We can also process your JTB certificate on your behalf."
        },
        {
          question: "How do I get my company's TIN after registration?",
          answer: "TIN, together with other CAC documents, will be sent to your email, on WhatsApp and via logistics delivery"
        },
        {
          question: "Do I need to file tax returns if my company hasn't started business?",
          answer: "Yes. New companies are required to file tax returns in their first year of business"
        },
        {
          question: "What are the penalties for not registering for tax in Nigeria?",
          answer: "5% of the tax owed for each month, or part of a month that your return is late, up to a maximum of 25%"
        },
        {
          question: "What is a Tax clearance certificate?",
          answer: "This is a document issued by the Tax authority to a taxpayer (companies) confirming that the taxpayer has fulfilled all tax obligations"
        },
        {
          question: "What is Tax Promax?",
          answer: "Tax Promax is an online system that integrates both individuals and companies for effective tax payments and"
        }
      ]
    },
    {
      title: "NGO & Ministry Registration FAQs",
      icon: "🤝",
      faqs: [
        {
          question: "What is the best structure to register a ministry: NGO or LTD by Guarantee?",
          answer: "It is for charities, ministerial work with the sole purpose of providing social services without making money. An NGO is best for you. If you are a ministry school, you generate revenue from fees and other services while maintaining social welfare. Limited by guarantee is best"
        },
        {
          question: "What documents are needed to register an NGO with CAC?",
          answer: "Trustee information, aims and objectives of the NGO, IDS of Trustees, Passport Photo, Signature, Newspaper publication, trustee declaration"
        },
        {
          question: "How long does it take to register an NGO in Nigeria?",
          answer: "About 4 to 6 weeks"
        },
        {
          question: "Can I include religious or humanitarian objectives in my NGO?",
          answer: "Yes"
        },
        {
          question: "How much does it cost to register an NGO?",
          answer: "Legacy Benjamin Consult charges ₦130,000 for NGO registration"
        }
      ]
    },
    {
      title: "Compliance & Post-Incorporation FAQs",
      icon: "📋",
      faqs: [
        {
          question: "What is Annual Return, and why is it compulsory?",
          answer: "Annual returns are a way of reporting to CAC yearly that you are still in Business. It is important because it informs CAC about how much you are making annually, and it is part of your duty as a business owner to comply"
        },
        {
          question: "How do I change the name, address, or directors of my company?",
          answer: "You can do that via post-incorporation through the services of an agent"
        },
        {
          question: "What happens if I don't file my company's annual returns?",
          answer: "Your business status will be INACTIVE in CAC records, and after a long period, CAC will remove your business from their register"
        },
        {
          question: "Can I pause or close my company if I'm not using it?",
          answer: "Yes. CAC makes provision for the dissolution of the company"
        },
        {
          question: "What are post-incorporation filings, and when are they needed?",
          answer: "Post Incorporation filings are filings and modifications done on an entity that has already been registered with CAC, E.g. annual returns filing, change of company name, change of nature of business, e.t.c"
        }
      ]
    },
    {
      title: "Business Licensing & Permits FAQs",
      icon: "📜",
      faqs: [
        {
          question: "What is a business license, and why do I need one in Nigeria?",
          answer: "A license is an official document which serves as a permit issued by a regulatory authority, allowing your business to operate legally in a specific industry. It also ensures compliance with the specific laws governing such a sector"
        },
        {
          question: "Which types of businesses require licences in Nigeria?",
          answer: "The following businesses require a license: Export businesses require an export license, Businesses that engage in numerous transactions require EFCC License, Real Estate requires a REDAN license, Lending and Fintech companies require a DUNS number and a CBN license, Food and drink businesses require a NAFDAC license, Loan companies require a lending license, Transportation/logistics requires a Courier License, Schools and educational centres require a TRCN certificate, Healthcare and medical centres (e.g., HEFAMAA, MDCN)"
        },
        {
          question: "Can I run my business without a license?",
          answer: "No. Running a business in a sector that requires a license without a license is a criminal offence, and you will be prosecuted"
        },
        {
          question: "Should I trademark my brand?",
          answer: "Yes. A trademark registration gives you exclusive rights to your intellectual property"
        }
      ]
    },
    {
      title: "General Business FAQs",
      icon: "💼",
      faqs: [
        {
          question: "Can foreigners register a company in Nigeria?",
          answer: "Yes. Registration of companies with foreign participation is ₦100,000,000 (100 million) shares. Registration cost is ₦3,000,000 @ Legacy Benjamin Consult"
        },
        {
          question: "What are the most affordable business structures in Nigeria?",
          answer: "Business name remains the most affordable business structure for SMEs and sole proprietors. Though some businesses may require a company registration"
        },
        {
          question: "Is it better to start as a business name or a company?",
          answer: "It depends on the nature of the business and affordability. If it's a small business, then Business Name is okay"
        },
        {
          question: "Do I need a lawyer to register my business?",
          answer: "Not always. An accountant can also do the job"
        },
        {
          question: "How can I verify if a company is registered with CAC?",
          answer: "You can do this by confirming the list of registered companies on the CAC search portal"
        },
        {
          question: "What services do you offer?",
          answer: "You can visit our services page"
        }
      ]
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
              Frequently Asked
              <span className="block">Questions</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto leading-relaxed">
              Find answers to common questions about our corporate services and business registration in Nigeria.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-8 bg-white border-b border-secondary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {faqCategories.map((category, index) => (
              <motion.button
                key={index}
                onClick={() => setOpenCategory(index)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  openCategory === index
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="mr-2">{category.icon}</span>
                {category.title}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-gradient-to-br from-secondary-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={openCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              {faqCategories[openCategory].title}
            </h2>
            <p className="text-lg text-secondary-600">
              Get answers to your questions about {faqCategories[openCategory].title.toLowerCase()}
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqCategories[openCategory].faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-secondary-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary-50 transition-colors duration-200"
                >
                  <div className="flex items-start">
                    <HelpCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <h3 className="text-lg font-semibold text-secondary-900 pr-4 leading-relaxed">
                      {faq.question}
                    </h3>
                  </div>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-secondary-100"
                    >
                      <div className="px-6 py-6 text-secondary-700 leading-relaxed bg-secondary-50">
                        <div className="flex items-start">
                          <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="bg-white rounded-xl shadow-lg p-8 border border-secondary-200">
              <h3 className="text-2xl font-bold text-secondary-900 mb-4">
                Still Have Questions?
              </h3>
              <p className="text-secondary-600 mb-6 max-w-2xl mx-auto">
                Can't find the answer you're looking for? Our expert team is here to help you with all your corporate registration and compliance needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="mailto:Admin@corporatezaddy.ng"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300"
                >
                  Email Us
                </motion.a>
                <motion.a
                  href="https://wa.me/+2348066108299"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300"
                >
                  WhatsApp Us
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQs;
