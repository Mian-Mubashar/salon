import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const TestimonialCard = ({ testimonial }) => {
    return (
        <div className="bg-light p-8 rounded-xl relative hover:shadow-lg transition-shadow duration-300">
            <Quote size={40} className="text-gold/20 absolute top-6 right-6" />
            <p className="text-gray-600 italic mb-6 leading-relaxed relative z-10">"{testimonial.content}"</p>
            <div className="flex items-center">
                <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                    onError={(e) => { e.target.src = 'https://placehold.co/100x100'; }}
                />
                <div>
                    <h4 className="font-bold text-dark">{testimonial.name}</h4>
                    <p className="text-gold text-xs uppercase tracking-wider">{testimonial.role}</p>
                </div>
            </div>
        </div>
    );
};

export default TestimonialCard;
