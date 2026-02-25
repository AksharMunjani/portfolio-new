"use client";

import { motion } from "framer-motion";
import FadeIn from "./animations/FadeIn";
import { experience } from "@/data/resume";
import { FiBriefcase } from "react-icons/fi";

export default function Experience() {
    return (
        <section id="experience" className="py-16 sm:py-24 md:py-32 relative scroll-mt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <FadeIn>
                    <div className="text-center mb-10 sm:mb-16">
                        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
                            Work History
                        </p>
                        <h2 className="text-3xl md:text-5xl font-bold text-white">
                            Professional{" "}
                            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                Experience
                            </span>
                        </h2>
                    </div>
                </FadeIn>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-purple-500/30 to-transparent" />

                    {experience.map((exp, i) => (
                        <FadeIn
                            key={exp.company}
                            direction={i % 2 === 0 ? "left" : "right"}
                            delay={i * 0.15}
                        >
                            <div
                                className={`relative flex flex-col md:flex-row items-start mb-4 sm:mb-6 md:mb-12 mt-3 last:mb-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                    }`}
                            >
                                {/* Timeline dot */}
                                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 z-10">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            delay: i * 0.2,
                                            type: "spring",
                                            stiffness: 200,
                                        }}
                                        className="w-8 h-8 bg-[#0f0f1a] border-2 border-violet-500 rounded-full flex items-center justify-center"
                                    >
                                        <FiBriefcase className="text-violet-400 text-xs" />
                                    </motion.div>
                                </div>

                                {/* Content Card */}
                                <div
                                    className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8" : "md:pl-8"
                                        }`}
                                >
                                    <motion.div
                                        whileHover={{ y: -3 }}
                                        className="group bg-[#0f0f1a] border border-white/[0.06] rounded-2xl p-4 sm:p-6 hover:border-violet-500/30 transition-all duration-500"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.03] to-cyan-500/[0.03] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <div className="relative z-10">
                                            <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 text-xs font-medium mb-3">
                                                {exp.period}
                                            </span>
                                            <h3 className="text-xl font-bold text-white mb-1">
                                                {exp.role}
                                            </h3>
                                            <p className="text-violet-400 text-sm font-medium mb-4">
                                                {exp.company}
                                            </p>
                                            <ul className="space-y-2">
                                                {exp.description.map((desc, j) => (
                                                    <li
                                                        key={j}
                                                        className="flex items-start gap-2 text-gray-400 text-sm"
                                                    >
                                                        <span className="w-1.5 h-1.5 rounded-full bg-violet-500/50 mt-1.5 flex-shrink-0" />
                                                        {desc}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
