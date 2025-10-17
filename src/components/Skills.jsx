import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Skills = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const skills = [
    {
      category: 'Frontend',
      icon: '🎨',
      technologies: [
        { name: 'React', level: 85 },
        { name: 'Next.js', level: 80 },
        { name: 'TypeScript', level: 82 },
        { name: 'JavaScript', level: 88 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'HTML/CSS', level: 90 },
      ]
    },
    {
      category: 'Backend',
      icon: '⚙️',
      technologies: [
        { name: 'Node.js', level: 80 },
        { name: 'Express', level: 78 },
        { name: 'Python', level: 75 }
      ]
    },
    {
      category: 'Bases de Datos',
      icon: '🗄️',
      technologies: [
        { name: 'PostgreSQL', level: 80 },
        { name: 'MySQL', level: 78 },
        { name: 'MongoDB', level: 75 },
        { name: 'Redis', level: 70 },
        { name: 'Supabase', level: 72 },
      ]
    },
    {
      category: 'DevOps & Cloud',
      icon: '☁️',
      technologies: [
        { name: 'AWS', level: 70 },
        { name: 'Vercel', level: 80 },
        { name: 'Git & GitHub', level: 85 },
        { name: 'CI/CD', level: 72 },
      ]
    },
    {
      category: 'Herramientas',
      icon: '🛠️',
      technologies: [
        { name: 'VS Code', level: 90 },
        { name: 'Vite', level: 82 },
        { name: 'Webpack', level: 70 },
        { name: 'Electron', level: 86 }
      ]
    },
    {
      category: 'Tecnologías Emergentes',
      icon: '🚀',
      technologies: [
        { name: 'AI/ML Integration', level: 72 },
        { name: 'WebAssembly', level: 65 },
        { name: 'Microservicios', level: 70 },
        { name: 'Serverless', level: 68 },
      ]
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
    <section id="habilidades" ref={sectionRef} className="section-container bg-secondary/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Mis <span className="gradient-text">Habilidades</span>
          </h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-primary to-primary/60 mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <p className="text-muted-foreground mt-4 text-lg">
            Tecnologías y herramientas que domino
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              className="glass-effect p-8 rounded-xl card-hover group"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  className="text-4xl bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {skillGroup.icon}
                </motion.div>
                <h3 className="text-2xl font-bold">{skillGroup.category}</h3>
              </div>

              {/* Technologies List */}
              <div className="space-y-4">
                {skillGroup.technologies.map((tech, techIndex) => (
                  <motion.div
                    key={techIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + techIndex * 0.1 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-foreground font-medium">{tech.name}</span>
                      <span className="text-muted-foreground font-semibold">{tech.level}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${tech.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + techIndex * 0.1, ease: 'easeOut' }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="inline-block glass-effect rounded-lg p-6">
            <p className="text-muted-foreground text-lg">
              🚀 <span className="font-semibold text-foreground">Siempre aprendiendo</span> nuevas tecnologías y mejorando mis habilidades
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

