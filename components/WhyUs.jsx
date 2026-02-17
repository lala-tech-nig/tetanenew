'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Users, Target, Clock, Trophy, Video, Shield, ArrowRight } from 'lucide-react';

const benefits = [
    {
        icon: Users,
        title: 'Master Camera Techniques',
        description: 'Learn professional photography and videography techniques from exposure control to advanced lighting setups.',
    },
    {
        icon: Trophy,
        title: 'Creative Vision Development',
        description: 'Develop your unique visual style and learn to translate creative concepts into compelling photographs and films.',
    },
    {
        icon: Target,
        title: '1-on-1 Personalized Training',
        description: 'Direct mentorship from professional photographers and cinematographers focused on your specific goals and projects.',
    },
    {
        icon: Clock,
        title: 'Faster Skill Progression',
        description: 'Live feedback on your work helps you improve quickly, avoiding common mistakes and mastering pro techniques.',
    },
    {
        icon: Video,
        title: 'Live Virtual Sessions',
        description: 'Interactive training via Zoom or Google Meet. Get real-time critiques and guidance on your photography and videos.',
    },
    {
        icon: Shield,
        title: 'Industry Professionals',
        description: 'Learn from working photographers and videographers who know both the technical craft and creative business.',
    },
];

export default function WhyUs() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="why-us" className="section bg-gray-50 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

            <div className="container">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-block px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-bold uppercase tracking-wider text-gray-500 mb-6 shadow-sm">
                        Experience the Difference
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 tracking-tight">
                        Professional <span className="text-[#2563eb]">Visual Training</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Learn photography and cinematography from industry professionals. Master camera techniques, composition, lighting, editing, and the business of visual storytelling.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;
                        return (
                            <motion.div
                                key={benefit.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
                            >
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <Icon size={24} className="text-[#2563eb]" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-[#2563eb] transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                                    {benefit.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {benefit.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
