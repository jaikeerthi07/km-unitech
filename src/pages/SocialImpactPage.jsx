import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Globe, HandHeart } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import social1 from '../assets/social-impact/social-1.jpg';
import social2 from '../assets/social-impact/social-2.jpg';
import social3 from '../assets/social-impact/social-3.jpg';

const SocialImpactPage = () => {
    return (
        <div className="font-sans text-deep-green">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-deep-green text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                </div>
                <div className="container relative z-10 text-center max-w-4xl mx-auto px-4">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm"
                    >
                        <Heart className="w-6 h-6 text-accent-green mr-2 fill-current" />
                        <span className="text-accent-green font-medium">Social Responsibility</span>
                    </motion.div>

                    <motion.h1
                        className="text-4xl md:text-6xl font-heading font-bold mb-6"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        Building a Better Future Together
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto leading-relaxed"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        At KM UniTech, we believe implementation should create value for communities. Giving back is at the core of our mission.
                    </motion.p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <motion.div
                            className="md:w-1/2"
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-deep-green">
                                Impact-Driven Giving
                            </h2>
                            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    At KM UniTech, we strongly believe that innovation should create value not only for businesses, but also for people and communities. Giving back to society is a core part of our mission, and we are committed to making a meaningful difference through consistent and responsible actions.
                                </p>
                                <p>
                                    Our social impact initiatives include a wide range of contributions such as supporting NGOs, direct donations, purchasing and distributing essential resources, educational assistance, and community-driven programs.
                                </p>
                                <p>
                                    Depending on the need and situation, we contribute either by collaborating with trusted organizations or by directly arranging and delivering support ourselves.
                                </p>
                            </div>
                        </motion.div>
                        <motion.div
                            className="md:w-1/2 grid grid-cols-2 gap-4"
                            initial={{ x: 20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="space-y-4 mt-8">
                                <img src={social1} alt="Community Support" className="rounded-2xl shadow-lg w-full h-48 object-cover object-top hover:scale-105 transition-transform duration-300" />
                                <div className="bg-accent-green/10 p-6 rounded-2xl">
                                    <HandHeart className="w-8 h-8 text-deep-green mb-2" />
                                    <h3 className="font-bold text-deep-green">Direct Support</h3>
                                    <p className="text-sm text-gray-600">Reaching those in need directly.</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-deep-green/5 p-6 rounded-2xl">
                                    <Users className="w-8 h-8 text-deep-green mb-2" />
                                    <h3 className="font-bold text-deep-green">Community</h3>
                                    <p className="text-sm text-gray-600">Empowering local communities.</p>
                                </div>
                                <img src={social2} alt="Donation Drive" className="rounded-2xl shadow-lg w-full h-48 object-cover object-top hover:scale-105 transition-transform duration-300" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-deep-green">Our Contributions</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            A transparent record of our completed and upcoming donation initiatives.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { img: social1, title: "NGO Support", date: "Recent Initiative" },
                            { img: social2, title: "Resource Distribution", date: "Ongoing" },
                            { img: social3, title: "Educational Assistance", date: "Year Round" }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                            >
                                <div className="relative overflow-hidden h-64">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                </div>
                                <div className="p-6">
                                    <p className="text-sm text-accent-green font-bold mb-2">{item.date}</p>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm">
                                        Reflecting our belief that small, thoughtful actions can lead to long-term positive change.
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quote Section */}
            <section className="py-20 bg-deep-green text-white">
                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto"
                    >
                        <Globe className="w-12 h-12 text-accent-green mx-auto mb-6" />
                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 leading-tight">
                            "At KM UniTech, we don’t just build technology — we build responsibility, trust, and a better future together."
                        </h2>
                        <div className="w-24 h-1 bg-accent-green mx-auto rounded-full"></div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default SocialImpactPage;
