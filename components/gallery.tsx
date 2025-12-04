"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Reveal } from "./reveal"

const galleryImages = [
  {
    "id": 1,
    "src": "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764858294/gallery_5_ypoa3p.webp",
    "alt": "Interior Imah Kayu dengan elemen kayu yang hangat",
    "title": "Interior Imah Kayu"
  },
  {
    "id": 2,
    "src": "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764858294/gallery_4_suxj0n.webp",
    "alt": "Kopi Premium yang disajikan dengan sempurna",
    "title": "Kopi Premium"
  },
  {
    "id": 3,
    "src": "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764858297/gallery_6_jsofjx.webp",
    "alt": "Suasana cafe dengan pencahayaan hangat",
    "title": "Suasana Cafe"
  },
  {
    "id": 4,
    "src": "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764858296/galeri_1_nwekh3.png",
    "alt": "Ruang makan di luar dengan pemandangan alami",
    "title": "Ruang Makan Outdoor"
  },
  {
    "id": 5,
    "src": "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764858292/gallery_8_xovn5w.webp",
    "alt": "Layanan kopi dengan tanaman hijau di sekitar",
    "title": "Layanan Kopi"
  },
  {
    "id": 6,
    "src": "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764858292/gallery_7_rdky8a.webp",
    "alt": "Lampu terang menyinari ruangan malam hari",
    "title": "Suasana Malam"
  },
  {
    "id": 7,
    "src": "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764854397/carosel_4_sihmav.png",
    "alt": "Tempat duduk dengan meja kayu dan pemandangan",
    "title": "Tempat Duduk Nyaman"
  },
  {
    "id": 8,
    "src": "https://res.cloudinary.com/dabfgxhyk/image/upload/v1764858292/gallery_3_ycajew.webp",
    "alt": "Bagian depan kafe dengan desain kayu yang hangat",
    "title": "Bagian Depan Kafe"
  }
]


export function Gallery() {
  return (
    <section className="py-10 lg:py-12 bg-background" id="gallery">
      <div className="container-custom">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-4">
              Galeri <span className="italic font-light text-primary">Imah Kayu</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Jelajahi keindahan dan kehangatan Imah Kayu melalui koleksi foto-foto pilihan kami.
            </p>
          </div>
        </Reveal>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  },
                },
              }}
              className="group relative h-64 rounded-lg overflow-hidden"
            >
              <Reveal delay={index * 0.08}>
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300" />

                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-center">
                    <h3 className="font-serif text-2xl font-semibold text-white mb-2">{image.title}</h3>
                    <p className="text-white/80 text-sm">{image.alt}</p>
                  </div>
                </motion.div>
              </Reveal>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
