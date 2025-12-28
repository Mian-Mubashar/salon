import React, { useState } from 'react';
import ServiceCard from '../components/ServiceCard';
import SectionHeading from '../components/SectionHeading';
import CTA from '../components/CTA';
import { services } from '../data/services';
import { motion } from 'framer-motion';

const Services = () => {
    const [filter, setFilter] = useState('All');
    const categories = ['All', ...new Set(services.map(s => s.category))];

    const filteredServices = filter === 'All'
        ? services
        : services.filter(s => s.category === filter);

    return (
        <div className="pt-24 pb-0">
            <div className="container mx-auto px-4 mb-16">
                <SectionHeading title="Our Features Services" subtitle="Enhance Your Beauty" centered={true} />

                {/* Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${filter === cat
                                ? 'bg-gold text-white shadow-lg'
                                : 'bg-white text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredServices.map(service => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </motion.div>
            </div>

            <CTA />
        </div>
    );
};

export default Services;
