import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Wifi, Tv, Utensils, Users, Star } from 'lucide-react';
import SEO from '../components/SEO';

const Home = () => {
    return (
        <div className="pt-0 font-body text-[var(--secondary)]">
            <SEO title="Home" />
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img src="/assets/hero_building.jpg" alt="Senakod Hotel Building" className="w-full h-full object-cover" />
                    {/* Dark Gradient Overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 z-10"></div>
                </div>

                <div className="container relative z-20 text-center text-white px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <div className="flex justify-center gap-2 mb-6 text-[var(--accent)]">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="currentColor" className="opacity-90" />)}
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black mb-6 font-heading tracking-tight leading-tight text-white">
                            Welcome to <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[var(--primary)] to-[var(--accent)]">Senakod</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                            Your home of comfort. Experience the pinnacle of luxury, serenity, and top-tier hospitality in Ho.
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 justify-center">
                            <Link to="/rooms" className="px-10 py-4 bg-[var(--primary)] text-white rounded-[var(--radius)] font-medium hover:bg-[var(--accent)] hover:text-black transition-all duration-300 shadow-lg shadow-[var(--primary)]/20">
                                View Our Rooms
                            </Link>
                            <Link to="/contact" className="px-10 py-4 bg-transparent border border-white/30 text-white rounded-[var(--radius)] font-medium hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm">
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-24 bg-[var(--bg-body)]">
                <div className="container text-center">
                    <span className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-bold">Discover Local Luxury</span>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-8 text-[var(--secondary)]">A Stay Like No Other</h2>
                    <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
                        Nestled in the serene environment of Barracks NewTown, Senakod Hotel offers a unique blend of modern architecture and warm Ghanaian hospitality. Whether you are here for business or leisure, we provide a sanctuary of peace and comfort.
                    </p>
                </div>
            </section>

            {/* Services/Features */}
            <section className="py-24 bg-white relative">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">World Class Facilities</h2>
                        <div className="w-24 h-1 bg-[var(--accent)] mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={<Users size={28} />}
                            title="Conference"
                            description="State-of-the-art conference rooms for successful business events."
                        />
                        <FeatureCard
                            icon={<Utensils size={28} />}
                            title="Fine Dining"
                            description="Exquisite local and continental culinary delights."
                        />
                        <FeatureCard
                            icon={<Wifi size={28} />}
                            title="Fast WiFi"
                            description="Seamless connectivity throughout the premises."
                        />
                        <FeatureCard
                            icon={<Tv size={28} />}
                            title="DSTV Lounge"
                            description="Premium entertainment in our exclusive lounge."
                        />
                    </div>
                </div>
            </section>

            {/* Rooms Preview */}
            <section className="py-24 bg-[var(--secondary)] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--primary-dark)]/10 skew-x-12 transform origin-top-right"></div>
                <div className="container relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                        <div>
                            <span className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-bold">Accommodation</span>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold mt-3">Curated Rooms</h2>
                        </div>
                        <Link to="/rooms" className="text-[var(--accent)] hover:text-white transition-colors mt-6 md:mt-0 underline decoration-[var(--accent)] underline-offset-8">View All Suites</Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <RoomPreviewCard title="Executive Suite" price="GH₵ 400" />
                        <RoomPreviewCard title="Semi-Executive" price="GH₵ 300" />
                        <RoomPreviewCard title="Standard Room" price="GH₵ 200" />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="p-8 bg-[var(--bg-body)] rounded-[var(--radius)] group hover:bg-[var(--primary)] transition-all duration-500 border border-transparent hover:border-[var(--accent)]/50"
    >
        <div className="w-16 h-16 bg-white text-[var(--primary)] rounded-full flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-500 group-hover:text-[var(--accent)]">
            {icon}
        </div>
        <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-white transition-colors">{title}</h3>
        <p className="text-gray-500 group-hover:text-gray-100 transition-colors leading-relaxed">{description}</p>
    </motion.div>
);

const RoomPreviewCard = ({ title, price }) => (
    <div className="bg-[var(--primary-dark)] rounded-[var(--radius)] overflow-hidden group hover:-translate-y-2 transition-transform duration-500 border border-white/5 hover:border-[var(--accent)]">
        <div className="h-64 bg-gray-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700"></div>
            {/* Placeholder Image */}
            <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-heading text-2xl opacity-30">
                {title}
            </div>
            <div className="absolute bottom-6 left-6">
                <div className="bg-[var(--accent)] text-[var(--secondary)] px-4 py-1.5 text-sm font-bold uppercase tracking-wider inline-block">
                    {price} / Night
                </div>
            </div>
        </div>
        <div className="p-8">
            <h3 className="text-2xl font-heading font-bold mb-4 text-white group-hover:text-[var(--accent)] transition-colors">{title}</h3>
            <ul className="text-sm text-gray-400 space-y-2 mb-8 font-light">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full"></div>Air Conditioning</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full"></div>Complimentary Breakfast</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full"></div>Luxury Bedding</li>
            </ul>
            <Link to="/contact" className="block w-full text-center py-4 border border-white/20 text-white hover:bg-white hover:text-[var(--secondary)] transition-all duration-300 uppercase tracking-widest text-xs font-bold">
                Book Reservation
            </Link>
        </div>
    </div>
);

export default Home;
