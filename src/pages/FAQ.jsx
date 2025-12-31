import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

const FAQItem = ({ question, answer, isOpen, toggle }) => {
    return (
        <div className="border-b border-gray-200 last:border-0">
            <button
                onClick={toggle}
                className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
            >
                <span className={`text-lg font-heading font-bold transition-colors ${isOpen ? 'text-[var(--primary)]' : 'text-gray-800 group-hover:text-[var(--primary)]'}`}>
                    {question}
                </span>
                <span className={`ml-4 p-2 rounded-full transition-colors ${isOpen ? 'bg-[var(--primary)] text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-[var(--primary)]/10 group-hover:text-[var(--primary)]'}`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-gray-600 leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "What are the check-in and check-out times?",
            answer: "Our standard check-in time is from 2:00 PM, and check-out is by 12:00 PM (noon). Early check-in or late check-out requests are subject to availability and may incur an additional charge."
        },
        {
            question: "Is breakfast included in the room rate?",
            answer: "Yes, a complimentary English or Continental breakfast is included for all guests staying in our Executive, Semi-Executive, and Standard rooms."
        },
        {
            question: "Do you offer airport or terminal pickup services?",
            answer: "We can arrange shuttle services for guests upon request. Please contact our front desk at least 24 hours prior to your arrival with your travel details to make arrangements."
        },
        {
            question: "Is there free Wi-Fi available?",
            answer: "Absolutely! We provide high-speed complimentary Wi-Fi access throughout the hotel premises, including all guest rooms, the conference room, and public areas."
        },
        {
            question: "Do you have a restaurant and bar on-site?",
            answer: "Yes, our on-site restaurant serves a variety of delicious local and international cuisines. We also have a bar offering a wide selection of beverages."
        },
        {
            question: "Is there parking available?",
            answer: "Yes, we have a secure and spacious parking lot available free of charge for all our guests."
        },
        {
            question: "What forms of payment do you accept?",
            answer: "We accept Cash, Mobile Money (MoMo), and all major Credit/Debit cards."
        }
    ];

    return (
        <div className="pt-24 pb-16 min-h-screen bg-[var(--bg-body)]">
            <SEO title="Frequently Asked Questions" description="Find answers to common questions about Senakod Hotel's policies, amenities, and services." />

            <div className="container max-w-4xl mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-bold">Help Center</span>
                    <h1 className="text-4xl md:text-5xl font-heading font-black mb-6 text-[var(--secondary)]">Frequently Asked Questions</h1>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Everything you need to know about your stay at Senakod Hotel.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-[var(--radius)] shadow-xl border border-gray-100 p-6 md:p-10"
                >
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            toggle={() => setOpenIndex(index === openIndex ? -1 : index)}
                        />
                    ))}
                </motion.div>

                <div className="mt-12 text-center bg-[var(--primary)]/5 rounded-2xl p-8 border border-[var(--primary)]/10">
                    <HelpCircle className="mx-auto text-[var(--primary)] mb-4" size={32} />
                    <h3 className="text-xl font-bold text-[var(--secondary)] mb-2">Still have questions?</h3>
                    <p className="text-gray-600 mb-6">Can't find the answer you're looking for? Please contact our friendly team.</p>
                    <Link to="/contact" className="btn btn-primary px-8 py-3">
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FAQ;
