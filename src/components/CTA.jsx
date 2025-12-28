import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CTA = () => {
    return (
        <section className="py-20 bg-dark text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600948836101-f9ffda59d250?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="text-3xl md:text-5xl font-serif font-bold mb-6"
                >
                    Ready to Transform Your Look?
                </motion.h2>
                <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                    Book your appointment today and let our expert stylists bring your vision to life.
                </p>
                <Link
                    to="/book"
                    className="inline-block bg-gold text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-dark transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                >
                    Book Your Appointment
                </Link>
            </div>
        </section>
    );
};

export default CTA;
