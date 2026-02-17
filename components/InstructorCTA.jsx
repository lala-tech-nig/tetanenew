'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Sparkles, Users, TrendingUp, Heart, ArrowRight } from 'lucide-react';
import { generateInstructorLink } from '@/utils/whatsapp';

export default function InstructorCTA() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const benefits = [
        {
            icon: Users,
            title: 'Teach What You Love',
            description: 'Share your expertise with eager students',
        },
        {
            icon: TrendingUp,
            title: 'Earn Competitively',
            description: 'Get paid for your knowledge and time',
        },
        {
            icon: Heart,
            title: 'Make an Impact',
            description: 'Transform lives through personalized education',
        },
    ];

    const handleBecomeInstructor = () => {
        const whatsappLink = generateInstructorLink();
        window.open(whatsappLink, '_blank');
    };

    return (
        <section id="instructor" className="section relative overflow-hidden bg-gray-900 text-white">
            {/* Abstract Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2563eb] rounded-full blur-3xl opacity-10 translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500 rounded-full blur-3xl opacity-5 -translate-x-1/3 translate-y-1/3"></div>
            </div>

            <div className="container relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text Content */}
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-white/10">
                            <Sparkles size={16} className="text-[#2563eb]" />
                            <span className="text-[#2563eb] text-xs font-bold tracking-widest uppercase">Join Our Expert Community</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
                            Share Your Photography <br /> & Videography Expertise
                        </h2>
                        <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            Are you a professional photographer or cinematographer? Share your visual storytelling skills through personalized training and inspire the next generation of creators.
                        </p>

                        <button
                            onClick={handleBecomeInstructor}
                            className="bg-[#2563eb] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#1d4ed8] transition-all hover:scale-105 shadow-lg shadow-blue-900/20 inline-flex items-center gap-3"
                        >
                            Start Teaching Today
                            <ArrowRight size={20} />
                        </button>
                    </motion.div>

                    {/* Cards Content */}
                    <div className="flex-1 w-full">
                        <div className="grid gap-4">
                            {benefits.map((benefit, index) => {
                                const Icon = benefit.icon;
                                return (
                                    <motion.div
                                        key={benefit.title}
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={inView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                                        className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl flex items-center gap-6 hover:bg-white/10 transition-colors"
                                    >
                                        <div className="w-12 h-12 bg-[#2563eb]/20 rounded-full flex items-center justify-center shrink-0">
                                            <Icon size={24} className="text-[#2563eb]" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white mb-1">{benefit.title}</h3>
                                            <p className="text-gray-400 text-sm">{benefit.description}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
