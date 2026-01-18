import React from 'react';
import { motion } from 'framer-motion';
import { School, Building2, User } from 'lucide-react';

const Solutions = () => {
    const solutions = [
        {
            title: "Colleges & Institutions",
            icon: <School className="w-8 h-8" />,
            desc: "Curriculum upgrades & faculty development."
        },
        {
            title: "Startups & Businesses",
            icon: <Building2 className="w-8 h-8" />,
            desc: "Tech consultation & rapid prototyping."
        },
        {
            title: "Individual Learners",
            icon: <User className="w-8 h-8" />,
            desc: "Skill enhancement & career guidance."
        }
    ];

    return (
        <section id="solutions" className="section bg-gradient-to-b from-white to-yellow-50">
            <div className="container">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <span className="text-accent-green font-semibold uppercase tracking-wider text-sm">Target Audience</span>
                    <h2 className="text-3xl md:text-4xl text-deep-green mt-2">Solutions for Everyone</h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {solutions.map((item, index) => (
                        <motion.div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 group hover:shadow-glow transition-all"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-700 mb-6 group-hover:bg-yellow-400 group-hover:text-deep-green transition-colors">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-deep-green mb-2">{item.title}</h3>
                            <p className="text-gray-500">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Solutions;
