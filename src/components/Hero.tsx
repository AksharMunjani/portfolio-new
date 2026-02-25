"use client";

import { motion } from "framer-motion";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import TypeWriter from "./animations/TypeWriter";
import ParticleBackground from "./animations/ParticleBackground";
import { personalInfo } from "@/data/resume";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Particle Background */}
            <ParticleBackground />

            {/* Gradient Orbs */}
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-600/15 rounded-full blur-[120px] animate-pulse delay-1000" />

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Available for opportunities
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-3xl sm:text-5xl md:text-7xl font-bold leading-tight mb-4 sm:mb-6"
                >
                    <span className="text-white">Hi, I&apos;m </span>
                    <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                        {personalInfo.name}
                    </span>
                </motion.h1>

                {/* Typewriter roles */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-lg sm:text-2xl md:text-3xl text-gray-400 mb-6 sm:mb-8 min-h-[2.5rem]"
                >
                    I&apos;m a{" "}
                    <TypeWriter
                        words={personalInfo.roles}
                        className="text-violet-400 font-semibold"
                    />
                </motion.div>

                {/* Summary */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-gray-500 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed"
                >
                    {personalInfo.summary.substring(0, 180)}...
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white rounded-full font-medium text-sm shadow-lg shadow-violet-500/25 transition-all duration-300"
                        onClick={(e) => {
                            e.preventDefault();
                            document
                                .querySelector("#contact")
                                ?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        Get In Touch
                        <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                    <motion.a
                        href="/resume.pdf"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-8 py-3.5 border border-white/10 hover:border-violet-500/30 hover:bg-violet-500/5 text-white rounded-full font-medium text-sm transition-all duration-300"
                    >
                        <FiDownload />
                        Download CV
                    </motion.a>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute -bottom-24 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-5 h-8 rounded-full border-2 border-white/20 flex justify-center pt-1.5"
                    >
                        <motion.div className="w-1 h-1.5 bg-violet-400 rounded-full" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
