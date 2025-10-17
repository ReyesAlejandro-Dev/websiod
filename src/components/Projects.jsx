import { ExternalLink, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Projects = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const projects = [
    {
      title: 'Mas-Q\'-Cocos',
      description: 'Sitio web completo para restaurante de mariscos y cocos frescos. Incluye menú interactivo con imágenes reales, sistema de contacto vía WhatsApp, galería animada y testimonios de clientes de Google Maps.',
      technologies: ['React', 'Vite', 'CSS3', 'JavaScript'],
      link: 'https://masqcocos.netlify.app/',
      github: 'https://github.com/ReyesAlejandro-Dev',
      color: 'from-green-600/20 to-green-800/20'
    },
    {
      title: 'Seiji Japanese Bistro',
      description: 'Restaurante japonés en Culiacán. Diseño elegante con menú interactivo, galería de platillos, información de contacto completa y animaciones suaves inspiradas en la cultura japonesa. Incluye integración con Google Maps y redes sociales.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
      link: 'https://seiji-japanese.netlify.app/',
      github: 'https://github.com/ReyesAlejandro-Dev',
      color: 'from-red-600/20 to-red-800/20'
    },
    {
      title: 'Papelería y Mercería Trazos',
      description: 'Sitio web moderno para papelería en Culiacán. Diseño minimalista con toques azules, carrusel animado de 54 reseñas reales de Google Maps, mapa interactivo, sistema de contacto y funciones de compartir. Incluye auto-play de testimonios con controles intuitivos.',
      technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      link: 'https://papeleriatrazos.netlify.app/',
      github: 'https://github.com/ReyesAlejandro-Dev',
      color: 'from-blue-600/20 to-blue-800/20'
    }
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="proyectos" ref={sectionRef} className="section-container">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Mis <span className="gradient-text">Proyectos</span>
          </h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-primary to-primary/60 mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <p className="text-muted-foreground mt-4 text-lg">
            Explora algunos de los proyectos en los que he trabajado
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group glass-effect rounded-xl overflow-hidden card-hover"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              {/* Project Header */}
              <motion.div
                className={`h-64 bg-gradient-to-br ${project.color} relative overflow-hidden`}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-all duration-300 flex items-center justify-center">
                  <motion.div
                    className="text-6xl font-bold text-foreground/20"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {project.title.charAt(0)}
                  </motion.div>
                </div>
              </motion.div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      className="px-3 py-1 bg-secondary text-foreground rounded-full text-sm font-medium border border-border"
                      whileHover={{ scale: 1.1 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-4">
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold transition-all duration-300 hover:bg-primary/90"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={18} />
                    Ver Proyecto
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.a
            href="https://github.com/ReyesAlejandro-Dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 glass-effect rounded-lg font-semibold transition-all duration-300 hover:bg-accent group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div whileHover={{ rotate: 12 }}>
              <Github size={24} />
            </motion.div>
            Ver más proyectos en GitHub
            <motion.div whileHover={{ x: 5 }}>
              <ExternalLink size={20} />
            </motion.div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects

