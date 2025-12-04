"use client"

import { useEffect, useRef } from "react"

type Props = {
    titles?: string[]
    intervalMs?: number
}

export default function AnimatedTabTitle({
    titles,
    intervalMs = 2500,
}: Props): null {
    const intervalRef = useRef<number | null>(null)
    const indexRef = useRef(0)
    const originalTitleRef = useRef<string>(typeof document !== "undefined" ? document.title : "")

    useEffect(() => {
        if (typeof document === "undefined") return

        const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (prefersReduced) return

        const items = titles && titles.length > 0 ? titles : [originalTitleRef.current, "Reserve here !", "Kopi & Komunitas"]

        function start() {
            if (intervalRef.current) return
            intervalRef.current = window.setInterval(() => {
                if (document.hidden) return
                indexRef.current = (indexRef.current + 1) % items.length
                document.title = items[indexRef.current]
            }, intervalMs)
        }

        function stop() {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
                intervalRef.current = null
            }
        }

        // start immediately
        document.title = items[0]
        start()

        // pause when page not visible
        function handleVisibility() {
            if (document.hidden) stop()
            else start()
        }
        document.addEventListener("visibilitychange", handleVisibility)

        return () => {
            stop()
            document.removeEventListener("visibilitychange", handleVisibility)
            // restore original title when unmounting
            document.title = originalTitleRef.current
        }
    }, [titles, intervalMs])

    return null
}
