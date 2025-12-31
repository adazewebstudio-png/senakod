import React from 'react';
import { motion } from 'framer-motion';
import { Tv, Users, Utensils, Waves } from 'lucide-react';
import SEO from '../components/SEO';

const Facilities = () => {
    const facilities = [
        {
            title: 'Modern DSTV Lounge',
            description: 'Relax and unwind in our comfortable lounge area featuring the latest entertainment and sports channels.',
            icon: <Tv size={40} />
        },
        {
            title: 'Conference Room',
            description: 'A modern space meant for business meetings, workshops, and events. Equipped to ensure productivity.',
            icon: <Users size={40} />
        },
        {
            title: 'Restaurant',
            description: 'Savor delicious local and international cuisines prepared by our experienced culinary team.',
            icon: <Utensils size={40} />
        },
        {
            title: 'Swimming Pool',
            description: 'Take a refreshing dip in our pristine pool, perfect for relaxation after a long day.',
            icon: <Waves size={40} />
        }
    ];

    return (
        <div className="pt-24 pb-16 min-h-screen bg-[var(--bg-body)]">
            <SEO title="Facilities" description="Our facilities include a swimming pool, restaurant, conference room, and DSTV lounge." />
            <div className="container">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold mb-6">Our Facilities</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We offer more than just a room. Enjoy our range of facilities designed for your comfort and enjoyment.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {facilities.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 flex gap-6 items-start"
                        >
                            <div className="p-4 bg-[var(--primary)]/10 text-[var(--primary)] rounded-xl shrink-0">
                                {item.icon}
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-3 text-gray-800">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Facilities;
