import React from 'react';
import { motion } from 'framer-motion';
import founderImg from '../../assets/founder.jpg';
import cofounderImg from '../../assets/cofounder.png';

const Founder = () => {
    return (
        <section id="founder" className="section bg-white text-deep-green py-24">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Side */}
                    <motion.div
                        className="lg:w-5/12 relative"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="relative p-2 border-2 border-accent-green rounded-2xl">
                            {/* Image */}
                            <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl">
                                <img
                                    src={founderImg}
                                    alt="Pradhosh KM - Founder & CEO"
                                    className="w-full h-auto object-cover object-top"
                                />
                                <div className="absolute bottom-0 left-0 w-full bg-deep-green/90 p-4 text-white">
                                    <h3 className="text-xl font-bold">Pradhosh KM</h3>
                                    <p className="text-sm text-accent-green">Founder & CEO, KM UniTech</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        className="lg:w-7/12"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="inline-block px-4 py-1 bg-green-50 text-deep-green rounded-full text-sm font-semibold mb-6">
                            Leadership
                        </div>
                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 leading-tight">
                            Build with purpose.<br />
                            <span className="text-accent-green">Lead with responsibility.</span>
                        </h2>

                        <div className="space-y-6 text-lg text-gray-700 leading-relaxed font-light">
                            <p>
                                <strong className="font-bold text-deep-green">Pradhosh KM</strong> is the Founder and CEO of KM UniTech, driven by a strong vision to build technology that creates real-world impact. With a deep interest in innovation, problem-solving, and community development, he founded KM UniTech with the belief that startups should focus not only on growth, but also on responsibility and purpose.
                            </p>
                            <p>
                                Starting from the ground up, Pradhosh has been actively involved in shaping the organization’s vision, strategy, and execution. His approach emphasizes continuous learning, practical implementation, and building solutions that are meaningful, scalable, and socially responsible.
                            </p>
                            <p>
                                Under his leadership, KM UniTech focuses on innovation, collaboration, and giving back to society through educational initiatives, knowledge-sharing platforms, and social impact programs. He strongly believes that consistency, integrity, and learning from experience are key drivers of long-term success.
                            </p>
                        </div>

                        <div className="mt-8 border-l-4 border-accent-green pl-6 italic text-gray-600">
                            "At the core of our journey is a simple principle: build with purpose, lead with responsibility, and grow together."
                        </div>
                    </motion.div>
                </div>

                {/* Co-Founder Section */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-16 mt-20">
                    {/* Image Side */}
                    <motion.div
                        className="lg:w-5/12 relative"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="relative p-2 border-2 border-accent-green rounded-2xl">
                            {/* Image */}
                            <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl">
                                <img
                                    src={cofounderImg}
                                    alt="Kalai Magal R - Co-Founder"
                                    className="w-full h-auto object-cover object-top"
                                />
                                <div className="absolute bottom-0 left-0 w-full bg-deep-green/90 p-4 text-white">
                                    <h3 className="text-xl font-bold">Kalai Magal R</h3>
                                    <p className="text-sm text-accent-green">Co-Founder, KM UniTech</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        className="lg:w-7/12"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 leading-tight">
                            Innovating with purpose.<br />
                            <span className="text-accent-green">Growing with vision.</span>
                        </h2>

                        <div className="space-y-6 text-lg text-gray-700 leading-relaxed font-light">
                            <p>
                                As the <strong className="font-bold text-deep-green">Co-Founder</strong> of KM UniTech, <strong className="font-bold text-deep-green">Kalai Magal R</strong> plays a key role in supporting the organization’s vision and strengthening its foundation. With a strong focus on collaboration, execution, and growth, she contributes to building solutions that align with KM UniTech’s mission of innovation with responsibility.
                            </p>
                            <p>
                                From strategy planning to operational support, she works closely with the leadership team to ensure smooth execution of ideas and long-term sustainability. Her approach emphasizes teamwork, adaptability, and continuous improvement.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Founder;
