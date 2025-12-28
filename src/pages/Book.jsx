import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle } from 'lucide-react';
import { services } from '../data/services';

const Book = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        service: '',
        date: '',
        time: '',
        name: '',
        email: '',
        phone: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep(2);
        // Simulate API call
        setTimeout(() => {
            // Done
        }, 1000);
    };

    return (
        <div className="pt-24 pb-20 bg-light min-h-screen">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden p-8 md:p-12">

                    {step === 1 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <SectionHeading title="Book Appointment" subtitle="Reserve Your Spot" centered={true} />

                            <form onSubmit={handleSubmit} className="space-y-6 mt-8">
                                {/* Service Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Service</label>
                                    <select
                                        required
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold outline-none"
                                        value={formData.service}
                                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                    >
                                        <option value="">Choose a service...</option>
                                        {services.map(s => (
                                            <option key={s.id} value={s.title}>{s.title} ({s.price})</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Date */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                                        <div className="relative">
                                            <input
                                                type="date"
                                                required
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold outline-none"
                                                value={formData.date}
                                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {/* Time */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
                                        <select
                                            required
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold outline-none"
                                            value={formData.time}
                                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                        >
                                            <option value="">Select time...</option>
                                            <option value="09:00">09:00 AM</option>
                                            <option value="10:00">10:00 AM</option>
                                            <option value="11:00">11:00 AM</option>
                                            <option value="12:00">12:00 PM</option>
                                            <option value="13:00">01:00 PM</option>
                                            <option value="14:00">02:00 PM</option>
                                            <option value="15:00">03:00 PM</option>
                                            <option value="16:00">04:00 PM</option>
                                            <option value="17:00">05:00 PM</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="border-t border-gray-100 my-6 pt-6">
                                    <h4 className="text-lg font-semibold mb-4 text-dark">Your Details</h4>

                                    <div className="space-y-4">
                                        <input
                                            type="text"
                                            required
                                            placeholder="Full Name"
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold outline-none"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                        <input
                                            type="email"
                                            required
                                            placeholder="Email Address"
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold outline-none"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                        <input
                                            type="tel"
                                            required
                                            placeholder="Phone Number"
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold outline-none"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gold text-white py-4 rounded-lg font-bold text-lg hover:bg-dark transition-colors shadow-lg"
                                >
                                    Confirm Booking
                                </button>
                            </form>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-12"
                        >
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle size={40} className="text-green-500" />
                            </div>
                            <h2 className="text-3xl font-serif font-bold mb-4 text-dark">Thank You!</h2>
                            <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                Your appointment request has been received. We will contact you shortly at <strong>{formData.phone}</strong> to confirm your booking.
                            </p>
                            <button
                                onClick={() => setStep(1)}
                                className="text-gold font-semibold hover:text-dark transition-colors"
                            >
                                Book Another Appointment
                            </button>
                        </motion.div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Book;
