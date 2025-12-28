import React from 'react';
import SectionHeading from '../components/SectionHeading';
import CTA from '../components/CTA';
import { motion } from 'framer-motion';

const About = () => {
    const team = [
        { name: "Jessica Parker", role: "Master Stylist", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { name: "David Chen", role: "Color Specialist", image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { name: "Sarah Williams", role: "Spa Director", image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { name: "Mike Ross", role: "Nail Artist", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
    ];

    return (
        <div className="pt-24 pb-0">

            {/* Story Section */}
            <section className="container mx-auto px-4 mb-20">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2">
                        <img src="https://images.unsplash.com/photo-1590540180006-36971c22e35c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Salon interior" className="rounded-xl shadow-lg w-full" />
                    </div>
                    <div className="md:w-1/2">
                        <SectionHeading title="Our Story" subtitle="About Us" centered={false} />
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Verified excellence since 2010. Kamran Salon began with a simple mission: to empower individuals through the art of beauty. What started as a small boutique has grown into the city's premier destination for luxury styling and wellness.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            We believe that beauty is personal. Our team of certified professionals attends quarterly international workshops to stay ahead of trends, ensuring you receive world-class care in every visit.
                        </p>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="bg-light py-20">
                <div className="container mx-auto px-4">
                    <SectionHeading title="Meet The Experts" subtitle="Our Team" centered={true} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="bg-white rounded-xl overflow-hidden shadow-md text-center group"
                            >
                                <div className="h-80 overflow-hidden">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                </div>
                                <div className="p-4">
                                    <h3 className="text-xl font-bold font-serif">{member.name}</h3>
                                    <p className="text-gold text-sm uppercase tracking-wide">{member.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 text-center container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-3">Quality First</h3>
                        <p className="text-gray-500">We never compromise on the products we use or the training of our staff.</p>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-3">Client Focused</h3>
                        <p className="text-gray-500">Your satisfaction and comfort are our highest priorities from the moment you walk in.</p>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-3">Eco Conscious</h3>
                        <p className="text-gray-500">We are committed to sustainable beauty practices and cruelty-free products.</p>
                    </div>
                </div>
            </section>

            <CTA />
        </div>
    );
};

export default About;
