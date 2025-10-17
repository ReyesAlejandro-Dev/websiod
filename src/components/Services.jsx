import { Code, Palette, Zap, Wrench, Server, Globe, MapPin, Phone, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Services = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const services = [
    {
      icon: Code,
      title: 'Sitios Web para Negocios Locales',
      description: 'Diseño y desarrollo de sitios web específicos para restaurantes, tiendas y servicios locales.',
    },
    {
      icon: MapPin,
      title: 'Integración con Google Maps',
      description: 'Incluyo Google Maps para que tus clientes te encuentren fácilmente.',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Business',
      description: 'Botones y enlaces directos para que tus clientes te contacten por WhatsApp.',
    },
    {
      icon: Palette,
      title: 'Diseños Adaptables',
      description: 'Diseños responsive que se ven perfectos en móviles y tablets.',
    },
    {
      icon: Zap,
      title: 'Entrega Rápida',
      description: 'Obtén tu sitio web en pocos días, no semanas.',
    },
    {
      icon: Phone,
      title: 'Soporte Directo',
      description: 'Estoy disponible para resolver tus dudas y ayudarte con actualizaciones.',
    },
  ]

  const additionalServices = [
    {
      icon: Globe,
      title: 'Registro de Dominios',
      description: 'Ayuda con la compra y configuración de dominios .com y otros.',
    },
    {
      icon: Server,
      title: 'Bases de Datos',
      description: 'Configuración y gestión de bases de datos para tu aplicación web.',
    },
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
    <section id="servicios" ref={sectionRef} className="section-container bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Mis <span className="gradient-text">Servicios</span>
          </h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-primary to-primary/60 mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <p className="text-muted-foreground mt-4 text-lg">
            Soluciones específicas para negocios locales
          </p>
        </motion.div>

        {/* Main Services Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="glass-effect p-6 rounded-xl card-hover group"
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div
                className="mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="text-primary" size={28} />
                </div>
              </motion.div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Services */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-center mb-6 text-foreground">
            Servicios Adicionales <span className="text-muted-foreground text-lg font-normal">(Costo extra)</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                className="glass-effect p-6 rounded-xl card-hover group"
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <motion.div
                  className="mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="text-primary" size={28} />
                  </div>
                </motion.div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="text-center mt-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <p className="text-muted-foreground text-sm">
              * Los servicios de dominio y bases de datos tienen un costo adicional debido a que requieren inversión directa.
            </p>
          </motion.div>
        </motion.div>

        {/* Local Business Focus */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="inline-block glass-effect rounded-lg p-6">
            <p className="text-muted-foreground text-lg">
              📍 <span className="font-semibold text-foreground">Especializado en negocios locales</span> - Conozco las necesidades de tu comunidad
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services

