"use client";

import { motion } from "framer-motion";
import FadeIn from "./animations/FadeIn";
import { personalInfo } from "@/data/resume";
import {
    FiMail,
    FiPhone,
    FiMapPin,
    FiGithub,
    FiLinkedin,
    FiSend,
} from "react-icons/fi";

const contactInfo = [
    { icon: FiMail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: FiPhone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: FiMapPin, label: "Location", value: personalInfo.location, href: "#" },
];

const socials = [
    { icon: FiGithub, href: personalInfo.github, label: "GitHub" },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
];

export default function Contact() {
    return (
        <section id="contact" className="py-16 sm:py-24 md:py-32 relative scroll-mt-20">
            {/* Background accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <FadeIn>
                    <div className="text-center mb-10 sm:mb-16">
                        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
                            Get In Touch
                        </p>
                        <h2 className="text-3xl md:text-5xl font-bold text-white">
                            Let&apos;s{" "}
                            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                Connect
                            </span>
                        </h2>
                    </div>
                </FadeIn>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <FadeIn direction="left">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4">
                                Have a project in mind?
                            </h3>
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                I&apos;m always open to discussing new projects, creative ideas,
                                or opportunities to be part of your vision. Feel free to reach
                                out!
                            </p>

                            <div className="space-y-4 mb-8">
                                {contactInfo.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        className="group flex items-center gap-4 p-4 bg-[#0f0f1a] border border-white/[0.06] rounded-xl hover:border-violet-500/30 transition-all duration-300"
                                    >
                                        <div className="w-10 h-10 bg-violet-500/10 rounded-lg flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
                                            <item.icon className="text-violet-400 text-lg" />
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-xs">{item.label}</p>
                                            <p className="text-white text-sm">{item.value}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            {/* Social Links */}
                            <div className="flex gap-3">
                                {socials.map((s) => (
                                    <motion.a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ y: -3, scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-12 h-12 bg-[#0f0f1a] border border-white/[0.06] rounded-xl flex items-center justify-center text-gray-400 hover:text-violet-400 hover:border-violet-500/30 transition-all duration-300"
                                    >
                                        <s.icon className="text-lg" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </FadeIn>

                    {/* Contact Form */}
                    <FadeIn direction="right" delay={0.2}>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="group">
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full px-4 py-3.5 bg-[#0f0f1a] border border-white/[0.06] rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all duration-300"
                                    />
                                </div>
                                <div className="group">
                                    <input
                                        type="email"
                                        placeholder="Your Email"
                                        className="w-full px-4 py-3.5 bg-[#0f0f1a] border border-white/[0.06] rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all duration-300"
                                    />
                                </div>
                            </div>
                            <input
                                type="text"
                                placeholder="Subject"
                                className="w-full px-4 py-3.5 bg-[#0f0f1a] border border-white/[0.06] rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all duration-300"
                            />
                            <textarea
                                rows={5}
                                placeholder="Your Message"
                                className="w-full px-4 py-3.5 bg-[#0f0f1a] border border-white/[0.06] rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all duration-300 resize-none"
                            />
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white rounded-xl font-medium text-sm shadow-lg shadow-violet-500/25 transition-all duration-300"
                            >
                                Send Message
                                <FiSend className="text-sm" />
                            </motion.button>
                        </form>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
