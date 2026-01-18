import React from 'react';
import { motion } from 'framer-motion';
import { Video, Briefcase, Palette, Package } from 'lucide-react';

const Offerings = () => {
    const offerings = [
        {
            title: "Live Webinars & Workshops",
            desc: "Hands-on sessions with industry experts.",
            icon: <Video size={32} />,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Internship Programs",
            desc: "Real-time tasks & digital certifications.",
            icon: <Briefcase size={32} />,
            color: "bg-green-100 text-green-600"
        },
        {
            title: "KM Digital Studio",
            desc: "Creative & digital design services.",
            icon: <Palette size={32} />,
            color: "bg-purple-100 text-purple-600"
        },
        {
            title: "Skill-Based LearnKits",
            desc: "Starter-code products for rapid learning.",
            icon: <Package size={32} />,
            color: "bg-orange-100 text-orange-600"
        }
    ];

    return (
        <section id="offerings" className="section relative">
            <div className="container">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-accent-green font-semibold uppercase tracking-wider text-sm">What We Do</span>
                    <h2 className="text-3xl md:text-4xl text-deep-green mt-2">Our Offerings</h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {offerings.map((item, index) => (
                        <motion.div
                            key={index}
                            className="glass-card p-6 min-h-[250px] flex flex-col items-start hover:-translate-y-2 transition-transform duration-300 group"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className={`p-4 rounded-xl mb-6 ${item.color} group-hover:scale-110 transition-transform`}>
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-deep-green mb-3">{item.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Offerings;
