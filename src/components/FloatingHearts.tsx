"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingHearts() {
    const [hearts, setHearts] = useState<{ id: number; left: number; delay: number; duration: number; size: number; color: string }[]>([]);

    useEffect(() => {
        // تشكيلة ألوان مبهجة للقلوب
        const colors = ["text-red-500", "text-pink-400", "text-rose-500", "text-pink-300"];

        // زودنا العدد لـ 35 قلب
        const generated = Array.from({ length: 35 }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 5,
            duration: 4 + Math.random() * 5, // سرعة أسرع شوية
            size: 16 + Math.random() * 30, // أحجام أكبر
            color: colors[Math.floor(Math.random() * colors.length)],
        }));
        setHearts(generated);
    }, []);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    initial={{ y: "105vh", opacity: 0 }}
                    animate={{ y: "-10vh", opacity: [0, 0.7, 0.9, 0] }} // وضوح عالي جداً
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        delay: heart.delay,
                        ease: "linear",
                    }}
                    className={`absolute ${heart.color} drop-shadow-lg`}
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                    }}
                >
                    ❤️
                </motion.div>
            ))}
        </div>
    );
}