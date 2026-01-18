import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section bg-gradient-to-br from-gray-900 to-deep-green text-white">
            <div className="container">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Get In Touch</h2>
                        <p className="text-gray-300 mb-8 max-w-md">
                            Ready to start your journey? Contact us for queries about our programs, partnerships, or services.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-yellow-400">
                                    <Mail />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Email Us</p>
                                    <a href="mailto:kmunitech@gmail.com" className="text-lg font-semibold hover:text-yellow-400 transition-colors">kmunitech@gmail.com</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-yellow-400">
                                    <Phone />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">WhatsApp / Call</p>
                                    <p className="text-lg font-semibold">+91 78715 12063</p>
                                    <p className="text-lg font-semibold">+91 89257 57127</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-yellow-400">
                                    <Instagram />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Follow Us</p>
                                    <a href="https://instagram.com/km_unitech10" className="text-lg font-semibold hover:text-yellow-400 transition-colors">@km_unitech10</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-yellow-400">
                                    <MapPin />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Location</p>
                                    <p className="text-lg font-semibold">India | Serving Pan-India</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Simple Form */}
                    <motion.div
                        className="bg-white rounded-2xl p-8 text-deep-green shadow-2xl"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold mb-1">Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-green focus:ring-2 focus:ring-accent-green/20 outline-none transition-all" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-1">Email</label>
                                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-green focus:ring-2 focus:ring-accent-green/20 outline-none transition-all" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-1">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-green focus:ring-2 focus:ring-accent-green/20 outline-none transition-all" placeholder="How can we help?"></textarea>
                            </div>
                            <button type="button" className="w-full btn btn-primary justify-center">Send Message</button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
