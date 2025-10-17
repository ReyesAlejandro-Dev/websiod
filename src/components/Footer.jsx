import { Heart, Github, Mail, Phone, ArrowUp } from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="glass-effect border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center font-bold text-xl">
                RA
              </div>
              <span className="font-bold text-xl">Reyes Alejandro</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Desarrollador Web Front-End apasionado por crear experiencias digitales únicas.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-bold text-lg mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {['Inicio', 'Sobre Mí', 'Por Qué Elegirme', 'Servicios', 'Habilidades', 'Proyectos', 'Testimonios', 'Contacto'].map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                >
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, '-').replace('á', 'a').replace('é', 'e').replace('í', 'i')}`}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-bold text-lg mb-4">Contacto</h4>
            <ul className="space-y-3">
              <motion.li whileHover={{ x: 5 }}>
                <a
                  href="mailto:reyesalejandrorodriguez1b@gmail.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  <Mail size={16} />
                  Email
                </a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <a
                  href="tel:6675796421"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  <Phone size={16} />
                  Teléfono
                </a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <a
                  href="https://github.com/ReyesAlejandro-Dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  <Github size={16} />
                  GitHub
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        {/* Scroll to top button */}
        <div className="flex justify-center mb-6">
          <motion.button
            onClick={scrollToTop}
            className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-all duration-300 text-primary"
            aria-label="Volver arriba"
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <motion.p
              className="text-muted-foreground text-sm text-center sm:text-left"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              © {currentYear} Reyes Alejandro. Todos los derechos reservados.
            </motion.p>
            <motion.p
              className="flex items-center gap-1 text-muted-foreground text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Hecho con{' '}
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart size={16} className="text-primary" />
              </motion.span>{' '}
              y React
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

