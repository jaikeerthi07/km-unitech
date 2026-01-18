import React from 'react';
import { motion } from 'framer-motion';
import { Handshake } from 'lucide-react';
import collab1 from '../../assets/collaborations/collab-1.jpg';
import collab2 from '../../assets/collaborations/collab-2.jpg';
import collab3 from '../../assets/collaborations/collab-3.jpg';
import collab4 from '../../assets/collaborations/collab-4.jpg';

const Collaborations = () => {
    const collaborations = [
        { id: 1, img: collab1, title: "Universal Tech Solutions x KM UniTech" },
        { id: 2, img: collab2, title: "Hyper Hub x KM UniTech" },
        { id: 3, img: collab3, title: "Wyntrix x KM UniTech" },
        { id: 4, img: collab4, title: "White Devils x KM UniTech" },
    ];

    return (
        <section id="collaborations" className="section bg-gray-50">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-block p-3 bg-white rounded-full shadow-sm mb-6"
                    >
                        <Handshake size={32} className="text-accent-green" />
                    </motion.div>

                    <motion.h2
                        className="text-3xl md:text-5xl font-heading font-bold text-deep-green mb-6"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Strategic Collaborations
                    </motion.h2>

                    <motion.p
                        className="text-lg text-gray-600"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        Innovating together. Scaling impact. We are proud to announce our strategic collaborations aimed at driving innovation, creativity, and next-generation solutions.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {collaborations.map((collab, index) => (
                        <motion.div
                            key={collab.id}
                            className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="aspect-square relative overflow-hidden bg-white">
                                <img
                                    src={collab.img}
                                    alt={collab.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-deep-green/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                                    <p className="text-white font-bold text-lg">{collab.title}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collaborations;
