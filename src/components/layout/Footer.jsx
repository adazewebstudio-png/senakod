import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, MapPin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[var(--secondary)] text-white pt-16 pb-8">
            <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                <div>
                    <Link to="/" className="flex items-center gap-3 mb-6">
                        <img src="/assets/logo.jpeg" alt="Senakod Hotel Logo" className="h-12 w-12 rounded-full object-cover border-2 border-[var(--primary)]" />
                        <span className="text-2xl font-bold text-white font-heading tracking-tight">Senakod Hotel</span>
                    </Link>
                    <p className="text-gray-400 mb-6">Experience comfort and luxury in the heart of the city. Your home away from home.</p>
                    <div className="flex gap-4">
                        <a href="https://www.facebook.com/profile.php?id=100086033044616" target="_blank" rel="noopener noreferrer" className="bg-gray-700 p-2 rounded-full hover:bg-[var(--primary)] transition-colors">
                            <Facebook size={20} />
                        </a>
                        <a href="https://www.instagram.com/senakod_co_ltd/" target="_blank" rel="noopener noreferrer" className="bg-gray-700 p-2 rounded-full hover:bg-[var(--primary)] transition-colors">
                            <Instagram size={20} />
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Explore</h4>
                    <div className="flex flex-col gap-2 text-gray-400">
                        <Link to="/" className="hover:text-[var(--primary)] transition-colors">Home</Link>
                        <Link to="/rooms" className="hover:text-[var(--primary)] transition-colors">Our Rooms</Link>
                        <Link to="/facilities" className="hover:text-[var(--primary)] transition-colors">Facilities</Link>
                        <Link to="/contact" className="hover:text-[var(--primary)] transition-colors">Contact Us</Link>
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Support</h4>
                    <div className="flex flex-col gap-2 text-gray-400">
                        <Link to="/faq" className="hover:text-[var(--primary)] transition-colors">FAQs</Link>
                        <Link to="/terms" className="hover:text-[var(--primary)] transition-colors">Terms of Use</Link>
                        <Link to="/privacy" className="hover:text-[var(--primary)] transition-colors">Privacy Policy</Link>
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Contact Info</h4>
                    <ul className="space-y-4 text-gray-400">
                        <li className="flex items-start gap-3">
                            <MapPin className="text-[var(--primary)] shrink-0" size={20} />
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Senakod+Hotel,+Ho,+Ghana"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-[var(--primary)] transition-colors"
                            >
                                Ho Branch<br />Barracks NewTown, Ho
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="text-[var(--primary)] shrink-0" size={20} />
                            <div className="flex flex-col hover:text-[var(--primary)] transition-colors">
                                <a href="tel:+233543010406">+233 543 010 406</a>
                                <a href="tel:+233209726153">+233 209 726 153</a>
                            </div>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="text-[var(--primary)] shrink-0" size={20} />
                            <a href="mailto:info@senakodhotel.com" className="hover:text-[var(--primary)] transition-colors">info@senakodhotel.com</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">
                <p>&copy; {new Date().getFullYear()} Senakod Hotel. All rights reserved.</p>
                <p>Built by <span className="text-[var(--primary)] font-medium">Adaze Web Studio</span></p>
            </div>
        </footer>
    );
};

export default Footer;
