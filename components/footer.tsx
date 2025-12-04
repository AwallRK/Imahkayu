"use client"
import { motion } from "framer-motion"
import { Instagram, Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      href: "https://www.instagram.com/imahkayujatinangor",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      href: "https://api.whatsapp.com/send/?phone=6285797949367&text&type=phone_number&app_absent=0&utm_source=ig",
    },
  ]

  return (
    <footer
      className="pt-24 relative bg-gradient-to-b from-secondary/40 via-primary/5 to-primary/20 border-t border-border/50 backdrop-blur-sm"
      id="footer"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom py-16 lg:py-24 relative z-10 flex justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-12 items-start">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl lg:text-4xl font-serif font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
                Imah Kayu
              </h3>
              <p className="text-foreground/80 mb-6 leading-relaxed font-light italic text-l ">
                "Merupakan tempat di mana setiap tegukan kopi dan gigitan hidangan autentik membawa Anda lebih dekat ke kehangatan komunitas dan kenyamanan rumah."
              </p>
              <p className="text-foreground/70 mb-8 leading-relaxed font-medium tracking-wide">
                KEDAI KOPI & AUTHENTIC CULINARY
              </p>

              {/* Social Links */}
              <div className="flex gap-4 mb-10">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-primary-foreground hover:shadow-lg transition-all duration-300"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.92 }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    aria-label={social.name}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-accent/40 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <social.icon size={20} className="relative z-10" />
                    <span className="sr-only">{social.name}</span>
                  </motion.a>
                ))}
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    title: "Lokasi",
                    content: "Jatinangor, Bandung",
                    href: "https://maps.app.goo.gl/rTJpE71JXJpQYkZv9",
                  },
                  {
                    icon: Phone,
                    title: "Hubungi Kami",
                    content: "085797949367",
                    href: "tel:+6285797949367",
                  },
                  {
                    icon: Clock,
                    title: "Jam Buka",
                    content: "07:00 - 22:00 WIB",
                    href: undefined,
                  },
                ].map((item, index) => (
                  <motion.a
                    key={item.title}
                    href={item.href || "#"}
                    target={item.href?.startsWith("http") ? "_blank" : undefined}
                    rel={item.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-start gap-3 group cursor-pointer"
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="p-2 bg-accent/20 rounded-lg group-hover:bg-accent/40 transition-colors duration-300 mt-1">
                      <item.icon size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-0.5">
                        {item.title}
                      </p>
                      <p className="text-foreground/80 group-hover:text-primary transition-colors duration-300">
                        {item.content}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Map Embed (sejajar dengan informasi pada layar lg ke atas) */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-foreground mb-4">Our Location</h4>
            <div className="relative w-full h-120 rounded-lg overflow-hidden shadow-sm">
              <iframe
                title="Imah Kayu Jatinangor location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7148196232065!2d107.78438299999999!3d-6.9246533!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68c55476d58c1b%3A0xd70d1b17bc5e5da1!2sImah%20Kayu%20Jatinangor!5e0!3m2!1sid!2sid!4v1764854785834!5m2!1sid!2sid"
                className="w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>


      </div>
      {/* Footer Bottom */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <p className="text-sm text-foreground/60 mb-2">&copy; {currentYear} Imah Kayu. Semua hak dilindungi.</p>
        <p className="text-sm font-medium text-accent tracking-wider">#CeritaImahKayu</p>
      </motion.div>
    </footer>
  )
}
