import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const PricingCard = ({ packageItem }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className={`relative p-8 rounded-2xl border ${packageItem.recommended
                    ? 'bg-dark text-white border-gold shadow-xl scale-105-md'
                    : 'bg-white text-dark border-gray-200'
                }`}
        >
            {packageItem.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gold text-white px-4 py-1 rounded-full text-sm font-semibold uppercase tracking-wider">
                    Most Popular
                </div>
            )}

            <h3 className="text-2xl font-serif font-bold mb-2">{packageItem.name}</h3>
            <div className="flex items-baseline mb-8">
                <span className="text-4xl font-bold">$</span>
                <span className="text-5xl font-bold">{packageItem.price}</span>
            </div>

            <ul className="space-y-4 mb-8">
                {packageItem.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                        <Check size={20} className={`mr-3 flex-shrink-0 ${packageItem.recommended ? 'text-gold' : 'text-green-500'}`} />
                        <span className={packageItem.recommended ? 'text-gray-300' : 'text-gray-600'}>{feature}</span>
                    </li>
                ))}
            </ul>

            <Link
                to="/book"
                className={`block w-full py-3 rounded-lg text-center font-semibold transition-colors ${packageItem.recommended
                        ? 'bg-gold text-white hover:bg-white hover:text-dark'
                        : 'bg-dark text-white hover:bg-gold'
                    }`}
            >
                Choose Plan
            </Link>
        </motion.div>
    );
};

export default PricingCard;
