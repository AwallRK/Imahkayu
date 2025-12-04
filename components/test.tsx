"use client";

import Image from "next/image";
import { useState } from "react";

const testimonies = [
    {
        message:
            "Documentation of all aspects and safety is one of the strongest areas of PT Decorient Partaya Indonesia.",
        name: "Wahju Satriawan",
        title: "Project Manager, PT HM Sampoerna, Tbk",
        avatar: "https://res.cloudinary.com/dhdhwzifp/image/upload/v1752516442/image_10_mmzveo.png",
    },
    {
        message:
            "The project management team is cooperative and quite responsive. PT Decorient Partaya Indonesia has well-maintained and complete equipment, and the quality of their finishing work is also very good.",
        name: "Arjo Hary Tjahjono",
        title: "VP of Engineering, PT Nestle Indonesia",
        avatar: "https://res.cloudinary.com/dhdhwzifp/image/upload/v1752516442/image_8_kja5o3.png",
    },
    {
        message:
            "Decorient’s capable project management and engineering, along with supportive communication and cross-party collaboration have resulted in a quality performance with zero lost-time accidents. The unique architectural design and tight timeframe made this a challengeng project, which we have all together delivered successfully.",
        name: "Lembono Tjondro",
        title: "Project Director, PT Unilever Indonesia, Tbk",
        avatar: "https://res.cloudinary.com/dhdhwzifp/image/upload/v1752516442/image_7_aip90b.png",
    },
    {
        message:
            "The commitment and passion expressed by the project manager and director are impressive. They worked hand in hand with us in resolving problems. Decorient’s commitment in site management is outstanding.",
        name: "Vincent Cheng",
        title: "Chief Technical Officer, ALBA Group Asia",
        avatar: "https://res.cloudinary.com/dhdhwzifp/image/upload/v1752516442/image_9_dnwch7.png",
    },
    {
        message:
            "Decorient brings proven expertise in marine works with a qualified project management system, proactive leadership, and strong local partnerships, ensuring engineering excellence through clear communication and timely execution.",
        name: "Shinya Kawamoto",
        title: "Deputy Engineering Manager, Mitsui E&S Engineering Co., Ltd.",
        avatar: "https://res.cloudinary.com/dhdhwzifp/image/upload/v1752516444/image_6_zgilrl.png",
    },
];

export default function TestimonySection() {
    const repeatedTestimonies = Array.from(
        { length: 3 },
        () => testimonies
    ).flat();

    const [paused, setPaused] = useState(false);

    return (
        <section className="py-16">
            <div className="text-center md:mb-12 mb-6">
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-2">
                    Testimonials
                </h2>
            </div>
            <div className="relative overflow-hidden w-full py-4">
                <div
                    className={`flex w-max gap-6 animate-marquee${paused ? " animate-marquee-paused" : ""
                        }`}
                    onMouseDown={() => setPaused(true)}
                    onTouchStart={() => setPaused(true)}
                    onMouseUp={() => setPaused(false)}
                    onMouseLeave={() => setPaused(false)}
                    onTouchEnd={() => setPaused(false)}
                >
                    {repeatedTestimonies.map((t, index) => (
                        <div
                            key={index}
                            className="min-w-[320px] max-w-sm border border-gray-200 rounded-2xl p-6 shadow-sm bg-white flex flex-col flex-shrink-0"
                        >
                            <p className="text-gray-800 mb-6 text-xs flex-1">
                                &quot;{t.message}&quot;
                            </p>
                            <div className="flex items-center gap-4">
                                <Image
                                    src={t.avatar}
                                    alt={t.name}
                                    width={48}
                                    height={48}
                                    className="rounded-full object-cover"
                                />
                                <div>
                                    <p className="text-black text-sm">
                                        {t.name}
                                    </p>
                                    <p className="text-green-700 text-xs font-semibold">
                                        {t.title}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
