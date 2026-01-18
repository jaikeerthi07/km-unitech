import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Code, Brain } from 'lucide-react';

const About = () => {
    const domains = [
        { name: "UI/UX Design", icon: <Eye /> },
        { name: "Blockchain", icon: <Code /> },
        { name: "SQL & Data", icon: <Brain /> },
        { name: "Emerging Tech", icon: <Target /> },
    ];

    return (
        <section id="about" className="section bg-white/50">
            <div className="container">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.span
                        className="text-accent-green font-semibold tracking-wider text-sm uppercase"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Who We Are
                    </motion.span>
                    <motion.h2
                        className="text-3xl md:text-4xl text-deep-green mt-2 mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Empowering the Next Generation of Tech Leaders
                    </motion.h2>
                    <motion.p
                        className="text-gray-600"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        We are a hybrid product- and service-based startup dedicated to bridging the gap between academia and industry.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <motion.div
                        className="glass-card p-8 hover:border-accent-green transition-colors"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl text-deep-green mb-4 flex items-center gap-3">
                            <Target className="text-accent-green" /> Vision
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                            To become the leading destination for practical tech education and innovative digital solutions across India.
                        </p>
                    </motion.div>

                    <motion.div
                        className="glass-card p-8 hover:border-accent-green transition-colors"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl text-deep-green mb-4 flex items-center gap-3">
                            <Eye className="text-accent-green" /> Mission
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                            Providing hands-on industry focus through live projects, internships, and expert-led workshops.
                        </p>
                    </motion.div>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                    {domains.map((domain, index) => (
                        <motion.div
                            key={index}
                            className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-sm text-deep-green font-medium border border-gray-100"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            {domain.icon} {domain.name}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
