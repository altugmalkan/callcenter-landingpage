"use client";

import { Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-12 px-4 bg-neutral-950 border-t border-white/5">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col items-center md:items-start gap-2">
                    <div className="text-xl font-bold text-white tracking-tight">
                        AI<span className="text-blue-500">Receptionist</span>
                    </div>
                    <p className="text-sm text-neutral-500">
                        © {new Date().getFullYear()} AI Receptionist. All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-6">
                    <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                        Privacy Policy
                    </a>
                    <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                        Terms of Service
                    </a>
                </div>

                <div className="flex items-center gap-4">
                    <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors">
                        <Twitter className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors">
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
