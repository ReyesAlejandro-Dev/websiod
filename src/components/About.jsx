import { User, Calendar, MapPin, Code } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  
  const stats = [
    { icon: Calendar, label: 'Edad', value: '17 años' },
    { icon: Code, label: 'Experiencia', value: '5 meses' },
    { icon: MapPin, label: 'Ubicación', value: 'México' },
  ]

  const highlights = [
    {
      icon: '🎯',
      title: 'Desarrollo Web',
      description: 'Creación de sitios web modernos desde cero con código limpio y diseño elegante.',
    },
    {
      icon: '💡',
      title: 'Mejora de Sitios',
      description: 'Optimización y actualización de sitios existentes para mejor rendimiento y experiencia de usuario.',
    },
    {
      icon: '🚀',
      title: 'Entrega Rápida',
      description: 'Proyectos completados con eficiencia y calidad, cumpliendo los tiempos acordados.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
      },
    },
  }

  return (
    <section id="sobre-mi" ref={sectionRef} className="section-container">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Sobre <span className="gradient-text">Mí</span>
          </h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-primary to-primary/60 mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Left Column - Info */}
          <motion.div className="space-y-6" variants={itemVariants}>
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                className="p-3 glass-effect rounded-lg"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <User className="text-primary" size={28} />
              </motion.div>
              <h3 className="text-2xl font-bold">Reyes Alejandro</h3>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Desarrollador web especializado en crear sitios modernos con diseño elegante y código limpio. 
              Ofrezco desarrollo desde cero, mejora de sitios existentes y diseños completamente adaptables.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Me enfoco en entregar proyectos de calidad con tiempos rápidos. También ofrezco soporte 
              completo incluyendo configuración de dominios (.com) y bases de datos cuando sea necesario.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="glass-effect p-4 rounded-lg hover:border-primary/30 transition-all duration-300"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <stat.icon className="text-primary mb-2" size={24} />
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <p className="text-foreground font-semibold">{stat.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Highlights */}
          <motion.div className="space-y-4" variants={itemVariants}>
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="glass-effect p-6 rounded-xl card-hover"
                variants={itemVariants}
                whileHover={{ x: 10 }}
              >
                <h4 className="text-xl font-bold mb-3 text-foreground">
                  {highlight.icon} {highlight.title}
                </h4>
                <p className="text-muted-foreground">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

