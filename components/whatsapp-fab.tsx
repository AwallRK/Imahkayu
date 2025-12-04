"use client"

import Image from "next/image"
import React, { JSX } from "react"

const WHATSAPP_URL =
    "https://api.whatsapp.com/send/?phone=6285797949367&text&type=phone_number&app_absent=0&utm_source=ig"

export default function WhatsappFab(): JSX.Element {
    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat via WhatsApp"
            title="Chat via WhatsApp"
            className={
                "fixed right-4 bottom-4 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#1ebc55] rounded-full shadow-lg transition-colors animate-bounce"
            }
        >
            <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-white text-xs font-medium text-[#0b1220] px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                Reserve here !
            </span>

            <span className="flex items-center justify-center w-10 h-10 bg-white rounded-full p-1">
                <Image
                    src="/whatsapp.png"
                    alt="WhatsApp"
                    width={24}
                    height={24}
                    className="object-contain"
                    priority={false}
                />
            </span>
        </a>
    )
}
