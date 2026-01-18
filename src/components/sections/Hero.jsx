import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="section min-h-screen flex items-center justify-center pt-20 overflow-hidden relative">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 bg-white/50 border border-green-100 rounded-full px-4 py-1 mb-6 text-sm font-semibold text-accent-green"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        MSME–Udyam Approved Startup
                    </motion.div>

                    <h1 className="text-5xl md:text-6xl text-deep-green mb-6 leading-tight">
                        All Domains, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-green to-yellow-600">
                            One Destination
                        </span>
                    </h1>

                    <p className="text-lg text-gray-700 mb-8 max-w-lg">
                        Bridging the gap between academic education and industry requirements through hands-on, practical learning.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a href="#offerings" className="btn btn-primary group">
                            Explore Programs
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            Partner With Us
                        </a>
                    </div>
                </motion.div>

                {/* Visual Content */}
                <motion.div
                    className="relative flex justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Main Center Image */}
                    <div className="relative w-80 h-80 md:w-96 md:h-96">
                        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-200 to-green-100 rounded-full animate-pulse opacity-50 blur-xl"></div>
                        <img
                            src="/logo.jpg"
                            alt="KM UniTech Hero"
                            className="relative w-full h-full object-contain drop-shadow-2xl animate-float p-6"
                        />
                    </div>

                    {/* Floating Stats Card - Example */}
                    <motion.div
                        className="absolute -bottom-10 -right-5 md:right-10 glass-card p-4 flex items-center gap-4 max-w-xs"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        <div className="bg-green-100 p-3 rounded-full text-deep-green">
                            <Users size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Learners Impacted</p>
                            <h4 className="text-xl font-bold text-deep-green">5000+</h4>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
