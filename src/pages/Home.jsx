import React from 'react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import PricingCard from '../components/PricingCard';
import TestimonialCard from '../components/TestimonialCard';
import CTA from '../components/CTA';
import { services } from '../data/services';
import { pricingPackages } from '../data/pricing';
import { testimonials } from '../data/testimonials';
import { Star, Shield, Sparkles } from 'lucide-react';

const Home = () => {
    // Highlights Data
    const highlights = [
        { icon: <Star size={40} className="text-gold mb-4" />, title: "Expert Stylists", desc: "Top-tier professionals." },
        { icon: <Shield size={40} className="text-gold mb-4" />, title: "Hygiene Standards", desc: "Clean & sterilization." },
        { icon: <Sparkles size={40} className="text-gold mb-4" />, title: "Premium Products", desc: "Only the best brands." }
    ];

    return (
        <div className="pt-0"> {/* PT-0 because Hero is full screen or handles its own spacing */}
            <Hero />

            {/* Highlights */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {highlights.map((item, index) => (
                            <div key={index} className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-all duration-300">
                                <div className="flex justify-center">{item.icon}</div>
                                <h3 className="text-xl font-bold font-serif mb-2">{item.title}</h3>
                                <p className="text-gray-500">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="py-20 bg-light">
                <div className="container mx-auto px-4">
                    <SectionHeading title="Our Services" subtitle="Discover Your Style" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.slice(0, 3).map(service => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <a href="/services" className="text-gold font-semibold hover:text-dark transition-colors border-b-2 border-gold pb-1">View All Services</a>
                    </div>
                </div>
            </section>

            {/* Pricing Preview */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <SectionHeading title="Packages" subtitle="Transparent Pricing" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {pricingPackages.map(pkg => (
                            <PricingCard key={pkg.id} packageItem={pkg} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-light">
                <div className="container mx-auto px-4">
                    <SectionHeading title="Client Love" subtitle="Testimonials" centered={true} />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map(item => (
                            <TestimonialCard key={item.id} testimonial={item} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Instagram/Gallery Preview Grid (Static) */}
            <section className="py-0">
                <div className="grid grid-cols-2 md:grid-cols-4">
                    {[
                        "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                        "https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                        "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                        "https://images.unsplash.com/photo-1503951914875-452162b7f300?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    ].map((imgSrc, index) => (
                        <div key={index} className="h-64 relative group overflow-hidden">
                            <img
                                src={imgSrc}
                                alt="Gallery"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-dark/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white font-semibold tracking-wider">@kamransalon</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <CTA />
        </div>
    );
};

export default Home;
