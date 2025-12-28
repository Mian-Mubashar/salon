import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Info */}
                    <div>
                        <Link to="/" className="flex items-center space-x-2 mb-6">
                            <img src="/images/logo.png" alt="Kamran Salon" className="h-10 w-auto bg-white rounded-full p-1" />
                            <div className="flex flex-col">
                                <span className="text-xl font-bold font-serif tracking-wide text-white leading-none">KAMRAN</span>
                                <span className="text-xs text-gold tracking-[0.2em] font-medium">SALON</span>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Experience the art of beauty in a luxurious and relaxing atmosphere.
                            Our expert stylists are dedicated to making you look and feel your absolute best.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gold transition-colors duration-300">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gold transition-colors duration-300">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gold transition-colors duration-300">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b-2 border-gold inline-block pb-1">Quick Links</h3>
                        <ul className="space-y-3">
                            {['Home', 'Services', 'Gallery', 'Pricing', 'About', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                        className="text-gray-400 hover:text-gold transition-colors text-sm"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b-2 border-gold inline-block pb-1">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin size={20} className="text-gold mr-3 mt-1 flex-shrink-0" />
                                <span className="text-gray-400 text-sm">abbotabad near comsats university islamabad</span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={20} className="text-gold mr-3 flex-shrink-0" />
                                <span className="text-gray-400 text-sm">03234738205</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={20} className="text-gold mr-3 flex-shrink-0" />
                                <span className="text-gray-400 text-sm">mr.kamrankhan4@gmail.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Working Hours */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b-2 border-gold inline-block pb-1">Opening Hours</h3>
                        <ul className="space-y-3">
                            <li className="flex justify-between text-sm text-gray-400">
                                <span className="flex items-center"><Clock size={16} className="mr-2" /> Mon - Fri</span>
                                <span>9:00 AM - 8:00 PM</span>
                            </li>
                            <li className="flex justify-between text-sm text-gray-400">
                                <span className="flex items-center"><Clock size={16} className="mr-2" /> Saturday</span>
                                <span>10:00 AM - 6:00 PM</span>
                            </li>
                            <li className="flex justify-between text-sm text-gray-400">
                                <span className="flex items-center"><Clock size={16} className="mr-2" /> Sunday</span>
                                <span>Closed</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Kamran Salon. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0 text-gray-500 text-sm">
                        <a href="#" className="hover:text-gold">Privacy Policy</a>
                        <a href="#" className="hover:text-gold">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
