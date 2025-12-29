import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for your message! This is a static demo.");
    };

    return (
        <div className="pt-24 pb-20">
            <div className="container mx-auto px-4">
                <SectionHeading title="Get In Touch" subtitle="Contact Us" centered={true} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <div>
                        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 h-full">
                            <h3 className="text-2xl font-serif font-bold mb-8">Contact Information</h3>

                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="bg-gold/10 p-3 rounded-full mr-4 text-gold">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">Visit Us</h4>
                                        <p className="text-gray-500 mt-1">abbotabad near comsats university islamabad</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-gold/10 p-3 rounded-full mr-4 text-gold">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">Call Us</h4>
                                        <p className="text-gray-500 mt-1">03234738205</p>
                                        <p className="text-xs text-gray-400 mt-1">Mon-Fri from 9am to 6pm</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-gold/10 p-3 rounded-full mr-4 text-gold">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">Email Us</h4>
                                        <p className="text-gray-500 mt-1">mr.kamrankhan67@gmail.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-gold/10 p-3 rounded-full mr-4 text-gold">
                                        <Clock size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">Working Hours</h4>
                                        <p className="text-gray-500 mt-1">Mon - Fri: 9:00 AM - 8:00 PM</p>
                                        <p className="text-gray-500">Sat: 10:00 AM - 6:00 PM</p>
                                        <p className="text-gray-500">Sun: Closed</p>
                                    </div>
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="mt-8 h-48 bg-gray-200 rounded-lg w-full flex items-center justify-center text-gray-500 relative overflow-hidden">
                                <img src="https://placehold.co/600x400?text=Map+Embed" alt="Map" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                            <h3 className="text-2xl font-serif font-bold mb-6">Send a Message</h3>

                            <div className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                                        placeholder="Jane Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                                        placeholder="jane@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                                        placeholder="+1 (555) 000-0000"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea
                                        id="message"
                                        rows="4"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all resize-none"
                                        placeholder="How can we help you?"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gold text-white py-3 rounded-lg font-semibold hover:bg-dark transition-colors flex items-center justify-center"
                                >
                                    <Send size={18} className="mr-2" />
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
