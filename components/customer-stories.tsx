"use client"

import { Star, Coffee } from "lucide-react"
import { useEffect, useState, ReactNode } from "react"

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}


const customerStories = [
  {
    id: 1,
    name: "barelybb 1212",
    quote: "Despite the crowd, the service was fast. Waited for less than an hour. The food and service were great.",
    rating: 5.0,
  },
  {
    id: 2,
    name: "nabilah wulan dari",
    quote: "Feels like home and is affordable.",
    rating: 5.0,
  },
  {
    id: 3,
    name: "agnes florencia",
    quote: "Good food at a good price.",
    rating: 4.67,
  },
  {
    id: 4,
    name: "Bagas Alamsyah",
    quote: "Nice place, nice food.",
    rating: 5.0,
  },
  {
    id: 5,
    name: "Diah Rachmi",
    quote:
      "Spacious, affordable, and delicious menu. Loved the variety of drinks and food. Highly recommended for coffee lovers.",
    rating: 5.0,
  },
  {
    id: 6,
    name: "Muhammad Tangguh Prayoga Rafiansyah",
    quote:
      "Best romantic hangout spot. Recommended grilled chicken, good selection of beans. Playlist adds to the ambiance.",
    rating: 5.0,
  },
  {
    id: 7,
    name: "Irma Suryania",
    quote:
      "Great atmosphere for coffee lovers with a mountain view. Even though near a busy road, the inside feels cool.",
    rating: 4.67,
  },
  {
    id: 8,
    name: "Lenny Budiman",
    quote:
      "Cozy place with a view of Mount Manglayang. Palm sugar coffee, fried bananas, and Taiwanese tofu were great.",
    rating: 4.67,
  },
  {
    id: 9,
    name: "M Irfan",
    quote:
      "Comfortable space with all-wood furniture. Variety of food options, from heavy to light meals, including coffee and traditional drinks.",
    rating: 5.0,
  },
]


const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 !== 0

  return (
    <div className="flex gap-1">
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`full-${i}`} size={14} className="fill-accent text-accent" />
      ))}
      {hasHalfStar && <Star size={14} className="fill-accent/50 text-accent/50" />}
    </div>
  )
}

export function CustomerStories() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % customerStories.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Get 4 reviews starting from current index
  const displayedReviews = [
    customerStories[currentIndex],
    customerStories[(currentIndex + 1) % customerStories.length],
    customerStories[(currentIndex + 2) % customerStories.length],
    customerStories[(currentIndex + 3) % customerStories.length],
  ]

  return (
    <section className="py-20 lg:py-32" id="stories">
      <div className="container-custom">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-4">
              Cerita dari <span className="italic font-light text-primary">Pelanggan Kami</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Dengarkan cerita inspiratif dari orang-orang yang telah merasakan keindahan Imah Kayu.
            </p>
          </div>
        </Reveal>

        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedReviews.map((story) => (
              <div key={story.id}>
                <Reveal>
                  <div className="bg-background border border-border rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                    <div className="mb-3">{renderStars(story.rating)}</div>
                    <p className="text-foreground/85 leading-relaxed mb-4 text-sm italic flex-grow line-clamp-3">
                      "{story.quote}"
                    </p>
                    <div className="border-t border-border pt-4">
                      <p className="font-semibold text-foreground text-sm">{story.name}</p>
                      <p className="text-foreground/50 text-xs">Verified Review</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>

        <Reveal delay={0.3}>
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-12 text-center">
            <div className="flex justify-center mb-4">
              <Coffee className="text-primary" size={32} />
            </div>
            <h3 className="font-serif text-2xl lg:text-3xl text-foreground mb-3">Ceritakan Pengalaman Anda</h3>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Bagikan momen spesial Anda di Imah Kayu menggunakan hashtag{" "}
              <span className="font-semibold text-primary">#CeritaImahKayu</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}