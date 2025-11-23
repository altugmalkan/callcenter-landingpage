"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
    {
        question: "Can I use my existing phone number?",
        answer: "Yes! You can simply forward your missed calls to the dedicated number we provide, or we can help you port your existing number over.",
    },
    {
        question: "What languages does the AI speak?",
        answer: "Our AI is fluent in over 50 languages including English, Spanish, French, German, Turkish, and many more. It automatically detects the caller's language.",
    },
    {
        question: "How do I train the AI?",
        answer: "It's simple. You just upload your documents (PDFs, Word, etc.) or link your website. The AI reads and understands your business in minutes.",
    },
    {
        question: "Is there a long-term contract?",
        answer: "No. You can cancel anytime. We believe the value we provide will make you want to stay.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 px-4 bg-neutral-950">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Frequently Asked Questions
                    </h2>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="space-y-4"
                >
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-white/10 rounded-2xl bg-neutral-900/30 overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <span className="text-lg font-medium text-white">
                                    {faq.question}
                                </span>
                                <span className="ml-4 text-neutral-400">
                                    {openIndex === index ? <Minus /> : <Plus />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-neutral-400 leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
