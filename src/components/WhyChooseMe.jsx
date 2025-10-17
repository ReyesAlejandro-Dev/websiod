import { CheckCircle, Heart, MapPin, Zap, Phone, DollarSign } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const WhyChooseMe = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const reasons = [
    {
      icon: Heart,
      title: 'Comprensión Local',
      description: 'Entiendo las necesidades específicas de los negocios en tu comunidad y cómo una web puede ayudarte a destacar.'
    },
    {
      icon: MapPin,
      title: 'Conexión Local',
      description: 'Vivo y trabajo en el área, lo que significa comunicación directa y rápida sin intermediarios.'
    },
    {
      icon: Zap,
      title: 'Entrega Rápida',
      description: 'No necesitas esperar meses; puedo tener tu sitio web funcionando en cuestión de días.'
    },
    {
      icon: DollarSign,
      title: 'Precios Accesibles',
      description: 'Ofrezco soluciones web de calidad a precios justos para pequeños negocios y emprendedores.'
    },
    {
      icon: Phone,
      title: 'Soporte Directo',
      description: 'Siempre disponible para resolver tus dudas y ayudarte con actualizaciones.'
    },
    {
      icon: CheckCircle,
      title: 'Resultados Garantizados',
      description: 'Trabajo hasta que estés completamente satisfecho con el resultado final.'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="por-que-elegirme" ref={sectionRef} className="section-container bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            ¿Por Qué <span className="gradient-text">Elegirme?</span>
          </h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-primary to-primary/60 mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <p className="text-muted-foreground mt-4 text-lg">
            La elección perfecta para tu negocio local
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="glass-effect p-6 rounded-xl card-hover group"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <motion.div
                className="mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <reason.icon className="text-primary" size={28} />
                </div>
              </motion.div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{reason.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Local Business Focus */}
        <motion.div
          className="mt-16 glass-effect p-8 rounded-xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-4 text-foreground">Hecho para Negocios Locales</h3>
          <p className="text-muted-foreground text-lg mb-6 max-w-3xl mx-auto">
            Diseño sitios web específicamente pensados para restaurantes, tiendas, servicios y otros negocios locales 
            en tu área. Cada proyecto está enfocado en aumentar tu visibilidad y atraer más clientes.
          </p>
          <div className="flex flex-wrap justify-center gap-8 mt-8">
            {['Diseños 100% responsivos', 'Integración con Google Maps', 'Botón de WhatsApp'].map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <CheckCircle className="text-green-400" size={20} />
                <span className="text-muted-foreground">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChooseMe

