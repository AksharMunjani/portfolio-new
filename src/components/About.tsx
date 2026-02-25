"use client";

import FadeIn from "./animations/FadeIn";
import AnimatedCounter from "./animations/AnimatedCounter";
import { personalInfo, stats } from "@/data/resume";

export default function About() {
    return (
        <section id="about" className="py-16 sm:py-24 md:py-32 relative scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <FadeIn>
                    <div className="text-center mb-10 sm:mb-16">
                        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
                            About Me
                        </p>
                        <h2 className="text-3xl md:text-5xl font-bold text-white">
                            Know Me{" "}
                            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                Better
                            </span>
                        </h2>
                    </div>
                </FadeIn>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <FadeIn direction="left">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                A passionate{" "}
                                <span className="text-violet-400">MERN Stack Developer</span>{" "}
                                based in Surat, India
                            </h3>
                            <p className="text-gray-400 leading-relaxed mb-6">
                                {personalInfo.summary}
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {[
                                    "Scalable Solutions",
                                    "Clean Code",
                                    "UI/UX Focused",
                                    "Team Player",
                                ].map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-4 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-300 text-sm"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </FadeIn>

                    {/* Stats Grid */}
                    <FadeIn direction="right" delay={0.2}>
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat, i) => (
                                <div
                                    key={stat.label}
                                    className="group relative bg-[#0f0f1a] border border-white/[0.06] rounded-2xl p-6 text-center hover:border-violet-500/30 transition-all duration-500"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="relative z-10">
                                        <AnimatedCounter
                                            value={stat.value}
                                            className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent"
                                            duration={1.5 + i * 0.3}
                                        />
                                        <p className="text-gray-500 text-sm mt-2">{stat.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
