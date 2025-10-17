import { ArrowDown, Github, Mail, Phone } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>

      <motion.div
        className="section-container relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Image */}
          <motion.div
            className="mb-8 flex justify-center"
            variants={itemVariants}
          >
            <motion.div
              className="w-32 h-32 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center text-5xl font-bold shadow-2xl shadow-primary/20 border border-primary/30"
              whileHover={{ scale: 1.1, rotate: 5 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                y: {
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            >
              RA
            </motion.div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6"
            variants={itemVariants}
          >
            Hola, soy <span className="gradient-text">Reyes Alejandro</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-4"
            variants={itemVariants}
          >
            Desarrollador Web Front-End
          </motion.p>

          {/* Description */}
          <motion.p
            className="text-lg text-muted-foreground mb-2 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Ayudo a negocios locales como el tuyo a destacar en línea con sitios web modernos y funcionales.
          </motion.p>
          <motion.p
            className="text-base text-muted-foreground/70 mb-8 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Restaurantes • Tiendas • Servicios locales • Presencia digital efectiva
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4 justify-center mb-12"
            variants={itemVariants}
          >
            <motion.a
              href="#contacto"
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Aumenta tus clientes
            </motion.a>
            <motion.a
              href="#proyectos"
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ver Ejemplos
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center gap-6"
            variants={itemVariants}
          >
            <motion.a
              href="https://github.com/ReyesAlejandro-Dev"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass-effect rounded-full hover:bg-accent transition-all duration-300"
              aria-label="GitHub"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github size={24} />
            </motion.a>
            <motion.a
              href="mailto:reyesalejandrorodriguez1b@gmail.com"
              className="p-3 glass-effect rounded-full hover:bg-accent transition-all duration-300"
              aria-label="Email"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Mail size={24} />
            </motion.a>
            <motion.a
              href="tel:6675796421"
              className="p-3 glass-effect rounded-full hover:bg-accent transition-all duration-300"
              aria-label="Teléfono"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Phone size={24} />
            </motion.a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <ArrowDown size={32} className="text-muted-foreground" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero

