"use client";

import { motion } from "framer-motion";

export default function MaroNowSection() {
    // مفيش مقاسات ثابتة هنا خلاص، كل صورة هتظهر بحجمها الطبيعي
    const photos = [
        { id: 1, src: "/images/maro1.jpg", caption: "The smile that lights up my darkest nights. I could look at you forever." },
        { id: 2, src: "/images/maro2.jpg", caption: "Even when you're not trying, you're the most gorgeous human being I know." },
        { id: 3, src: "/images/maro3.jpg", caption: "Your heart is so big and pure. Everyone who knows you is lucky, but I’m the luckiest." },
        { id: 4, src: "/images/maro4.jpg", caption: "Always so effortlessly handsome. I am so lucky to call this man mine." },
        { id: 5, src: "/images/maro5.jpg", caption: "The most handsome boy in the world. How did I get so lucky to have you?" },
        { id: 6, src: "/images/maro6.jpg", caption: "Seeing you be so playful and sweet just makes me fall in love all over again." },
        { id: 7, src: "/images/maro7.jpg", caption: "That look... you have absolutely no idea how much power you hold over my heart." },
        { id: 8, src: "/images/maro8.jpg", caption: "Focused and driven. I love watching you work hard for your dreams, my brilliant boy." },
        { id: 9, src: "/images/maro9.jpg", caption: "So incredibly proud of everything you do. You inspire me every single day." },
        { id: 10, src: "/images/maro10.jpg", caption: "This face right here is my home, my comfort, and my absolute favorite view." },
        { id: 11, src: "/images/maro11.jpg", caption: "Your gentle soul melts my heart. I love every single version of you." },
    ];

    return (
        <section
            id="maro-now"
            className="min-h-screen flex flex-col items-center justify-center relative bg-transparent py-24 px-4 z-10"
        >
            {/* العنوان */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-5xl font-bold text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)] mb-4">
                    My Handsome Boy ❤️
                </h2>
                <p className="text-neutral-400 text-lg">
                    Falling more in love with the man you are becoming every single day.
                </p>
            </motion.div>

            {/* 
        شبكة Masonry حقيقية (Pinterest Style)
        columns-2 للموبايل، و columns-3 أو 4 للشاشات الأكبر
      */}
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 max-w-7xl w-full mx-auto px-2">
                {photos.map((photo, index) => (
                    <motion.div
                        key={photo.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                        // break-inside-avoid بتمنع الصورة إنها تتقسم بين عمودين
                        className="relative group overflow-hidden rounded-xl shadow-lg border border-neutral-800/50 mb-4 break-inside-avoid cursor-pointer"
                    >
                        {/* 
              h-auto هي اللي بتحافظ على أبعاد الصورة الأصلية من غير قص 
            */}
                        <img
                            src={photo.src}
                            alt={`Memory ${photo.id}`}
                            className="w-full h-auto block group-hover:scale-105 transition-transform duration-700"
                        />
                        {/* طبقة السواد والكابشن اللي بتظهر لما الماوس ييجي عليها */}
                        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 md:pb-6 px-2 text-center pointer-events-none">
                            <p className="text-rose-100 font-serif text-sm md:text-lg tracking-wide drop-shadow-md">
                                {photo.caption}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}