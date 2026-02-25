"use client";

import { motion } from "framer-motion";
import FadeIn from "./animations/FadeIn";
import StaggerContainer, {
    staggerItem,
} from "./animations/StaggerContainer";
import GlowCard from "./animations/GlowCard";
import { projects } from "@/data/resume";
import { FiExternalLink, FiFolder } from "react-icons/fi";

export default function Projects() {
    return (
        <section id="projects" className="py-16 sm:py-24 md:py-32 relative scroll-mt-20">
            {/* Background accent */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <FadeIn>
                    <div className="text-center mb-10 sm:mb-16">
                        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
                            My Work
                        </p>
                        <h2 className="text-3xl md:text-5xl font-bold text-white">
                            Featured{" "}
                            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                Projects
                            </span>
                        </h2>
                    </div>
                </FadeIn>

                {/* Projects Grid */}
                <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <motion.div key={project.title} variants={staggerItem}>
                            <GlowCard className="h-full">
                                <div className="flex flex-col h-full">
                                    {/* Project Icon Header */}
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center">
                                            <FiFolder className="text-violet-400 text-xl" />
                                        </div>
                                        <motion.div
                                            whileHover={{ rotate: -45 }}
                                            className="text-gray-500 hover:text-violet-400 transition-colors cursor-pointer"
                                        >
                                            <FiExternalLink className="text-lg" />
                                        </motion.div>
                                    </div>

                                    {/* Title & Subtitle */}
                                    <h3 className="text-xl font-bold text-white mb-1">
                                        {project.title}
                                    </h3>
                                    <p className="text-violet-400 text-sm font-medium mb-3">
                                        {project.subtitle}
                                    </p>

                                    {/* Description */}
                                    <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                                        {project.description}
                                    </p>

                                    {/* Highlights */}
                                    <ul className="space-y-1.5 mb-5">
                                        {project.highlights.slice(0, 3).map((h, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start gap-2 text-gray-500 text-xs"
                                            >
                                                <span className="w-1 h-1 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                                                {h}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/[0.06]">
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="px-2.5 py-1 bg-white/[0.04] rounded-md text-gray-400 text-xs font-mono"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </GlowCard>
                        </motion.div>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
