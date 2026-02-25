"use client";

import { FiGithub, FiLinkedin, FiHeart } from "react-icons/fi";
import { personalInfo } from "@/data/resume";

export default function Footer() {
    return (
        <footer className="py-8 border-t border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} {personalInfo.name}. Built with{" "}
                        <FiHeart className="inline text-violet-400 mx-1" />
                        using Next.js
                    </p>

                    <div className="flex items-center gap-4">
                        <a
                            href={personalInfo.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-violet-400 transition-colors"
                        >
                            <FiGithub className="text-lg" />
                        </a>
                        <a
                            href={personalInfo.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-violet-400 transition-colors"
                        >
                            <FiLinkedin className="text-lg" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
