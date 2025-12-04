import { useRef, useEffect } from "react"
import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"
import { Reveal } from "./reveal"

const menuItems = [
  {
    id: 1,
    name: "Nasi Goreng Spesial",
    category: "Authentic Culinary",
    image: "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764854016/product_7_sf4soj.png",
    description: "Nasi goreng dengan telur mata sapi, irisan tomat segar, mentimun, dan kerupuk sebagai pelengkap.",
  },
  {
    id: 2,
    name: "Pisang Bakar",
    category: "Appetizer",
    image: "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764854046/product_6_a8oo02.png",
    description: "Pisang bakar manis dengan sedikit karamelisasi di atasnya, cocok sebagai camilan atau penutup.",
  },
  {
    id: 3,
    name: "Es Jeruk Segar",
    category: "Beverage",
    image: "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764854019/product_5_nxgugn.png",
    description: "Es jeruk yang menyegarkan dengan campuran air jeruk alami dan es batu, sempurna untuk cuaca panas.",
  },
  {
    id: 4,
    name: "Kerak Telor",
    category: "Authentic Culinary",
    image: "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764854036/product_4_cc8sip.png",
    description: "terbuat dari telur bebek, beras ketan, ebi, dan kelapa parut, disajikan dengan taburan bawang goreng dan seledri.",
  },
  {
    id: 5,
    name: "Nasi Ayam Bumbu Hijau",
    category: "Authentic Culinary",
    image: "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764854031/product_2_wtqheg.png",
    description: "Nasi yang disajikan dengan ayam berbumbu hijau pedas dan segar, lengkap dengan irisan tomat dan cabai.",
  },
  {
    id: 6,
    name: "Kopi Susu Latte Art",
    category: "Beverage",
    image: "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764854026/product_1_pfkljo.png",
    description: "Kopi latte dengan seni latte art yang indah, menawarkan rasa kopi yang kuat dengan sentuhan manis dari susu.",
  },
  {
    id: 7,
    name: "Tahu Goreng",
    category: "Appetizer",
    image: "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764854025/product_3_xg4slz.png",
    description: "Tahu goreng renyah yang disajikan dengan irisan cabai dan daun bawang, cocok sebagai lauk atau camilan.",
  },
  {
    id: 8,
    name: "English Breakfast Tea",
    category: "Beverage",
    image: "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764854011/product_8_gilksx.png",
    description: "Teh hangat dengan rasa khas yang cocok untuk sarapan, memberikan kesegaran di pagi hari.",
  },
]

export function MenuGallery() {
  return (
    <section className="py-20 lg:py-32 bg-secondary/20" id="menu">
      <div className="container-custom">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-4">
              Jelajahi <span className="italic font-light text-primary">Menu Kami</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Koleksi pilihan kopi, makanan, dan minuman yang telah kami kurasi khusus untuk memberikan pengalaman
              terbaik bagi Anda.
            </p>
          </div>
        </Reveal>

        {/* Embla carousel: auto-scrolls right-to-left (scrollNext moves slides left) */}
        <CarouselGallery items={menuItems} />
      </div>
    </section>
  )
}

function CarouselGallery({ items }: { items: typeof menuItems }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const intervalRef = useRef<number | null>(null)

  const startAutoplay = () => {
    if (!emblaApi || intervalRef.current) return
    emblaApi.scrollTo(items.length - 1)

    intervalRef.current = window.setInterval(() => {
      if (!emblaApi) return
      emblaApi.scrollNext()
    }, 3000)
  }

  const stopAutoplay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  useEffect(() => {
    if (!emblaApi) return

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    startAutoplay()

    const handleVisibility = () => {
      if (document.hidden) stopAutoplay()
      else startAutoplay()
    }
    document.addEventListener("visibilitychange", handleVisibility)

    return () => {
      stopAutoplay()
      document.removeEventListener("visibilitychange", handleVisibility)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emblaApi])

  return (
    <div
      className="embla overflow-hidden"
      ref={emblaRef}
      onMouseEnter={() => stopAutoplay()}
      onMouseLeave={() => startAutoplay()}
    >
      <div className="flex gap-8 py-4">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="min-w-[80%] md:min-w-[48%] lg:min-w-[32%] px-6"  // Adjust padding here for more spacing
          >
            <Reveal delay={index * 0.1}>
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg mb-4 aspect-square bg-muted shadow-lg transition-transform transform hover:scale-105">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-accent font-medium uppercase tracking-wide">{item.category}</p>
                  <h3 className="font-serif text-xl font-semibold text-foreground">{item.name}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </div>
  )
}
