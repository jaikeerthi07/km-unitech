import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        "MSME–Udyam Approved Startup",
        "Industry-ready curriculum",
        "Real-time projects",
        "Pan-India reach",
        "Affordable and impactful learning"
    ];

    return (
        <section className="section bg-white">
            <div className="container grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl text-deep-green mb-6">Why Choose KM UniTech?</h2>
                    <p className="text-gray-600 mb-8">
                        We don't just teach; we transform. Our approach connects theoretical knowledge with practical industry demands.
                    </p>

                    <div className="space-y-4">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg border-l-4 border-accent-green"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <CheckCircle className="text-accent-green flex-shrink-0" />
                                <span className="font-semibold text-deep-green">{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    {/* Using the hero image or generic image here if user didn't provide a specific one for this section */}
                    <img
                        src="/home-content.jpg"
                        alt="Students learning"
                        className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-green/80 to-transparent flex flex-col justify-end p-8">
                        <p className="text-white text-lg font-medium">"Bridging the Gap"</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
