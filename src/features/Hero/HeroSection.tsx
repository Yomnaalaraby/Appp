"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronDown, Stars } from "lucide-react";

export default function HeroSection() {
    const fullText = "Happy 21st Birthday, my lovely boy! 21 years of you, 5 years of us, and a lifetime to go ❤️";
    const [displayedText, setDisplayedText] = useState("");
    const [showButton, setShowButton] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    // تتبع حركة الماوس عشان الإضاءة التفاعلية
    const handleMouseMove = (e: React.MouseEvent) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
    };

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index < fullText.length) {
                setDisplayedText(fullText.slice(0, index + 1));
                index++;
            } else {
                clearInterval(interval);
                setTimeout(() => setShowButton(true), 600);
            }
        }, 90);

        return () => clearInterval(interval);
    }, []);

    const handleScroll = () => {
        const nextSection = document.getElementById("baby-maro");
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section
            id="hero"
            onMouseMove={handleMouseMove}
            // خلينا الخلفية شفافة عشان القلوب تبان من وراها
            className="min-h-screen flex flex-col items-center justify-center relative bg-transparent overflow-hidden px-4 select-none z-10"
        >
            {/* 1. تأثير كشاف الماوس (Spotlight) */}
            <div
                className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(225, 29, 72, 0.15), transparent 40%)`,
                }}
            />

            {/* 2. أضواء النيون الضبابية في الخلفية (Aurora Blobs) */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-red-900/20 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"
            />
            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    rotate: [0, -90, 0],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-rose-900/20 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"
            />

            {/* 3. المحتوى والنص */}
            <div className="text-center max-w-3xl min-h-[80px] flex flex-col items-center justify-center relative z-10">
                <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-rose-500 mb-6 drop-shadow-[0_0_10px_rgba(225,29,72,0.8)]"
                >
                    <Stars size={32} />
                </motion.div>

                <h1 className="text-2xl md:text-5xl font-bold text-white leading-relaxed tracking-wide drop-shadow-[0_0_15px_rgba(225,29,72,0.5)]">
                    {displayedText}
                    <span className="animate-pulse text-rose-500 font-normal">|</span>
                </h1>
            </div>

            {/* 4. الزرار السحري */}
            <div className="absolute bottom-16 h-16 flex items-center justify-center z-10">
                {showButton && (
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        onClick={handleScroll}
                        className="group flex flex-col items-center gap-3 text-neutral-400 hover:text-rose-400 transition-colors focus:outline-none"
                    >
                        <span className="text-sm tracking-widest font-medium uppercase animate-pulse whitespace-nowrap drop-shadow-[0_0_8px_rgba(225,29,72,0.3)]">
                            Start Your Journey Here, Baby ✨                        </span>
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                            className="bg-neutral-900/80 p-2 rounded-full border border-neutral-800 group-hover:border-rose-500/50 group-hover:bg-rose-500/10 transition-all shadow-[0_0_15px_rgba(225,29,72,0.1)] group-hover:shadow-[0_0_20px_rgba(225,29,72,0.4)]"
                        >
                            <ChevronDown size={24} />
                        </motion.div>
                    </motion.button>
                )}
            </div>
        </section>
    );
}