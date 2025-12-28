import React from 'react';
import SectionHeading from '../components/SectionHeading';
import PricingCard from '../components/PricingCard';
import CTA from '../components/CTA';
import { pricingPackages, addOns } from '../data/pricing';

const Pricing = () => {
    return (
        <div className="pt-24 pb-0">
            <div className="container mx-auto px-4 mb-20">
                <SectionHeading title="Transparent Pricing" subtitle="Choose Your Package" centered={true} />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {pricingPackages.map(pkg => (
                        <PricingCard key={pkg.id} packageItem={pkg} />
                    ))}
                </div>

                <div className="max-w-4xl mx-auto">
                    <SectionHeading title="Add-On Services" subtitle="Enhance Your Experience" centered={true} />
                    <div className="bg-white rounded-xl shadow-lg p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                            {addOns.map((addon, idx) => (
                                <div key={idx} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 px-2 rounded transition-colors">
                                    <span className="text-lg font-medium text-gray-700">{addon.name}</span>
                                    <span className="text-gold font-bold">{addon.price}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <CTA />
        </div>
    );
};

export default Pricing;
