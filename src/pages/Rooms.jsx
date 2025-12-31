import React from 'react';
import { motion } from 'framer-motion';
import { Check, Wind, Snowflake, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Rooms = () => {
    const rooms = [
        {
            id: 1,
            name: 'Executive Suite',
            amenities: ['Air Condition', 'Complimentary Breakfast', 'Private En-suite', 'King Size Bed', 'City View'],
            icon: <Snowflake size={20} />,
            price: 'GH₵ 400',
            image: 'bg-emerald-900',
            popular: true
        },
        {
            id: 2,
            name: 'Semi Executive (AC)',
            amenities: ['Air Condition', 'Complimentary Breakfast', 'Private En-suite', 'Queen Size Bed', 'Work Desk'],
            icon: <Snowflake size={20} />,
            price: 'GH₵ 300',
            image: 'bg-emerald-800'
        },
        {
            id: 3,
            name: 'Semi Executive (Fan)',
            amenities: ['Ceiling Fan', 'Complimentary Breakfast', 'Private En-suite', 'Double Bed', 'Wardrobe'],
            icon: <Wind size={20} />,
            price: 'GH₵ 250',
            image: 'bg-emerald-700/80'
        },
        {
            id: 4,
            name: 'Standard Room',
            amenities: ['Ceiling Fan', 'Complimentary Breakfast', 'Shared/Private Bath', 'Standard Bed', 'Cozy Ambience'],
            icon: <Wind size={20} />,
            price: 'GH₵ 200',
            image: 'bg-emerald-600/50'
        }
    ];

    return (
        <div className="pt-24 pb-16 min-h-screen bg-[var(--bg-body)]">
            <SEO title="Accommodation" description="Browse our luxurious rooms and suites at Senakod Hotel. Best rates guaranteed." />
            <div className="container">
                <div className="text-center mb-16">
                    <span className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-bold">Luxury Living</span>
                    <h1 className="text-5xl font-heading font-black mb-6 text-[var(--secondary)]">Our Accommodation</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Experience comfort in our variety of rooms designed to suit your needs.
                        From our opulent Executive Suites to our cozy Standard rooms, luxury awaits.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto px-4">
                    {rooms.map((room, index) => (
                        <motion.div
                            key={room.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-[var(--radius)] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-black/5 hover:border-[var(--accent)] group flex flex-col md:flex-row h-full relative"
                        >
                            {room.popular && (
                                <div className="absolute top-0 right-0 z-10 bg-[var(--accent)] text-[var(--secondary)] text-xs font-bold px-3 py-1 uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}
                            <div className={`md:w-2/5 ${room.image} min-h-[250px] md:min-h-0 relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-white/30 font-heading text-3xl font-light">
                                    {room.name.split(' ')[0]}
                                </div>
                            </div>
                            <div className="p-8 md:w-3/5 flex flex-col justify-between relative bg-white md:bg-transparent">
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-2xl font-heading font-bold text-[var(--secondary)]">{room.name}</h3>
                                    </div>
                                    <div className="text-[var(--accent)] font-bold text-xl mb-6 flex items-center gap-2">
                                        {room.price} <span className="text-gray-400 text-sm font-normal text-black">/ Night</span>
                                    </div>

                                    <div className="space-y-3 mb-8">
                                        {room.amenities.map((item, i) => (
                                            <div key={i} className="flex items-center gap-3 text-gray-600">
                                                <div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full"></div>
                                                <span className="text-sm font-medium">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-gray-100">
                                    <Link to="/contact" className="flex items-center justify-center w-full py-3 bg-[var(--secondary)] text-white hover:bg-[var(--primary)] hover:text-white transition-all duration-300 font-medium tracking-wide rounded-[var(--radius)] uppercase text-xs">
                                        Book This Room
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Rooms;
