import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import CTA from '../components/CTA';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Gallery = () => {
    const images = [
        { id: 1, category: 'Hair', src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        { id: 2, category: 'Makeup', src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        { id: 3, category: 'Nails', src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        { id: 4, category: 'Hair', src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        { id: 5, category: 'Spa', src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        { id: 6, category: 'Makeup', src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        { id: 7, category: 'Nails', src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        { id: 8, category: 'Hair', src: 'https://plus.unsplash.com/premium_photo-1661963320607-aebac6fcb40d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 9, category: 'Spa', src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
    ];

    const [selectedImage, setSelectedImage] = useState(null);

    // Simplified Lightbox
    return (
        <div className="pt-24 pb-0">
            <div className="container mx-auto px-4 mb-16">
                <SectionHeading title="Our Masterpieces" subtitle="Visual Perfection" centered={true} />

                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {images.map(img => (
                        <motion.div
                            key={img.id}
                            className="break-inside-avoid relative group rounded-xl overflow-hidden cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            onClick={() => setSelectedImage(img)}
                        >
                            <img src={img.src} alt="Gallery" className="w-full h-auto object-cover rounded-xl" />
                            <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white font-medium">{img.category}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-dark/90 flex items-center justify-center p-4 backdrop-blur-md"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-4 right-4 text-white hover:text-gold"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={32} />
                        </button>
                        <img
                            src={selectedImage.src}
                            alt="Full view"
                            className="max-h-[85vh] max-w-full rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <CTA />
        </div>
    );
};

export default Gallery;
