"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";
import { Phone, Bot, TrendingUp, Check } from "lucide-react";

const content = [
    {
        title: "1. Connect Your Number",
        description:
            "Simply forward your missed calls to the dedicated number we provide. It takes less than 2 minutes to set up. No technical skills required. We handle the telecom infrastructure so you can focus on your business.",
        content: (
            <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] flex items-center justify-center text-white">
                <Phone className="w-20 h-20" />
            </div>
        ),
    },
    {
        title: "2. Train Your AI",
        description:
            "Upload your documents, pricing lists, or simply link your website. Our AI reads and understands your business in minutes. It learns your tone, your policies, and your answers to common questions.",
        content: (
            <div className="h-full w-full flex items-center justify-center text-white">
                <Bot className="w-20 h-20" />
            </div>
        ),
    },
    {
        title: "3. Watch Revenue Grow",
        description:
            "Sit back as your AI receptionist handles calls 24/7, books appointments, and qualifies leads. You'll receive instant notifications and transcripts for every interaction. Watch your conversion rates soar.",
        content: (
            <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] flex items-center justify-center text-white">
                <TrendingUp className="w-20 h-20" />
            </div>
        ),
    },
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-neutral-950">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                    How It Works
                </h2>
                <p className="text-neutral-400 text-lg">
                    Set up your AI receptionist in minutes.
                </p>
            </div>
            <div className="p-10">
                <StickyScroll content={content} />
            </div>
        </section>
    );
}
