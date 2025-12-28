import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle, centered = true, light = false }) => {
    return (
        <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-gold font-semibold uppercase tracking-wider text-sm mb-2"
            >
                {subtitle}
            </motion.p>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className={`text-3xl md:text-4xl font-serif font-bold ${light ? 'text-white' : 'text-dark'}`}
            >
                {title}
            </motion.h2>
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 60 }}
                transition={{ delay: 0.2 }}
                className={`h-1 bg-gold mt-4 ${centered ? 'mx-auto' : ''}`}
            />
        </div>
    );
};

export default SectionHeading;
