"use client";

import { motion } from "framer-motion";

export default function BabyMaroSection() {
    // داتا الصور والكابشنز الإنجليزي (تقدري تعدلي الكلام لو حابة)
    const babyPhotos = [
        {
            id: 1,
            src: "/images/baby1.jpg",
            caption: "Plotting how to steal my heart since day one...",
            rotation: -6, // درجة الميلان لليسار
        },
        {
            id: 2,
            src: "/images/baby2.jpg",
            caption: "Little did this cutie know he'd be my whole world.",
            rotation: 4,  // درجة الميلان لليمين
        },
        {
            id: 3,
            src: "/images/baby3.jpg",
            caption: "I fell for those eyes long before I even knew they'd be my favorite view.",
            rotation: -4,
        },
    ];

    return (
        <section
            id="baby-maro"
            className="min-h-screen flex flex-col items-center justify-center relative bg-transparent py-20 px-4 z-10"
        >
            {/* عنوان السيكشن */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-5xl font-bold text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)] mb-4">
                    Tiny Maro, Big Charm 🍼
                </h2>
                <p className="text-neutral-400 text-lg">Where the magic all started...</p>
            </motion.div>

            {/* كونتينر الصور (الـ Polaroids) */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 max-w-6xl">
                {babyPhotos.map((photo, index) => (
                    <motion.div
                        key={photo.id}
                        initial={{ opacity: 0, y: 50, rotate: photo.rotation }}
                        whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: index * 0.2 }} // تأخير بسيط عشان يظهروا واحدة واحدة
                        whileHover={{
                            scale: 1.05,
                            rotate: 0, // تتعدل لما يقف عليها
                            transition: { duration: 0.3 },
                        }}
                        className="bg-neutral-100 p-4 pb-6 rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_40px_rgba(225,29,72,0.2)] w-64 md:w-72 flex flex-col items-center cursor-pointer relative group transition-shadow"
                    >
                        {/* اللزقة اللي فوق الصورة (Tape effect) */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-5 bg-white/30 backdrop-blur-sm shadow-sm rotate-3 opacity-60 z-10"></div>

                        {/* الصورة */}
                        <div className="w-full aspect-square bg-neutral-300 relative overflow-hidden rounded-sm">
                            <img
                                src={photo.src}
                                alt={`Baby Maro ${photo.id}`}
                                className="object-cover w-full h-full grayscale-30 group-hover:grayscale-0 transition-all duration-500"
                            />
                        </div>

                        {/* الكابشن */}
                        <p className="mt-4 text-center text-neutral-800 font-medium font-serif text-sm px-2">
                            {photo.caption}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}