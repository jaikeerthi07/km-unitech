import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SocialImpact = () => {
    return (
        <section className="section bg-deep-green text-white relative overflow-hidden">
            {/* Background Particles (Simplified) */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            </div>

            <div className="container relative z-10 text-center max-w-3xl mx-auto">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    className="inline-block p-4 bg-white/10 rounded-full mb-8"
                >
                    <Heart size={48} className="text-yellow-400 fill-current animate-pulse" />
                </motion.div>

                <motion.h2
                    className="text-3xl md:text-5xl font-heading font-bold mb-6"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    Growth and innovation should create meaningful social impact.
                </motion.h2>

                <motion.p
                    className="text-lg text-green-100 mb-8 leading-relaxed"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    We are committed to giving back through NGO donations, food distribution initiatives, and community support.
                </motion.p>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                >
                    <Link to="/social-impact" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-deep-green font-bold rounded-full hover:bg-yellow-400 hover:text-deep-green transition-all shadow-lg mx-auto">
                        View Our Initiatives <ArrowRight size={20} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default SocialImpact;
