import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ service }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
        >
            <div className="h-64 overflow-hidden relative">
                <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => { e.target.src = 'https://placehold.co/600x400'; }}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-dark">
                    {service.category}
                </div>
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold font-serif text-dark group-hover:text-gold transition-colors">{service.title}</h3>
                    <span className="text-lg font-bold text-gold">{service.price}</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{service.description}</p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div className="flex items-center text-gray-400 text-sm">
                        <Clock size={16} className="mr-1" />
                        {service.duration}
                    </div>
                    <Link to="/book" className="text-dark font-medium hover:text-gold transition-colors text-sm uppercase tracking-wide">
                        Book Now
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default ServiceCard;
