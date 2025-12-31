import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import SEO from '../components/SEO';

const Contact = () => {
    return (
        <div className="pt-24 pb-16 min-h-screen">
            <SEO title="Contact Us" description="Get in touch with Senakod Hotel in Ho. Call us or visit our location at Barracks NewTown." />
            <div className="container">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                    <p className="text-gray-600">We are always ready to help you. Get in touch with us.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
                    >
                        <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition-all" placeholder="Your Name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition-all" placeholder="your@email.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition-all" placeholder="Inquiry about..." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition-all" placeholder="How can we help you?"></textarea>
                            </div>
                            <button type="submit" className="w-full btn btn-primary py-3 text-lg flex items-center justify-center gap-2">
                                <Send size={20} />
                                SendMessage
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Info & Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="bg-[var(--secondary)] text-white p-8 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold mb-6">Information</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-white/10 p-3 rounded-lg">
                                        <MapPin className="text-[var(--primary)]" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-lg">Location</h4>
                                        <p className="text-gray-300">Ho Branch<br />Barracks NewTown, Ho</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-white/10 p-3 rounded-lg">
                                        <Phone className="text-[var(--primary)]" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-lg">Phone</h4>
                                        <div className="flex flex-col text-gray-300">
                                            <a href="tel:+233543010406" className="hover:text-[var(--accent)] transition-colors">+233 543 010 406</a>
                                            <a href="tel:+233209726153" className="hover:text-[var(--accent)] transition-colors">+233 209 726 153</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-white/10 p-3 rounded-lg">
                                        <Mail className="text-[var(--primary)]" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-lg">Email</h4>
                                        <a href="mailto:info@senakodhotel.com" className="text-gray-300 hover:text-[var(--accent)] transition-colors">info@senakodhotel.com</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="h-[300px] bg-gray-200 rounded-2xl overflow-hidden shadow-md border border-gray-200">
                            <iframe
                                width="100%"
                                height="100%"
                                id="gmap_canvas"
                                src="https://maps.google.com/maps?q=Senakod+Hotel,+Ho&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight="0"
                                marginWidth="0"
                                title="Map"
                            ></iframe>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
