import { Star, Quote, Upload, X, Image as ImageIcon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { getTestimonials, createTestimonial } from '../lib/api'
import { Button } from '@/components/ui/button'
import { validateAPIConfig, isRetryableError, getAPIErrorMessage, calculateRetryDelay } from '../lib/api'
import { useAPIConnection } from '../hooks/useAPIConnection'

const Testimonials = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    content: '',
    rating: 5,
    image: null
  })
  const [imagePreview, setImagePreview] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  
  // Connection status monitoring
  const { isConnected, isChecking, lastChecked, checkConnection } = useAPIConnection()

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async (retryAttempt = 0) => {
    try {
      setError(null)
      
      // Validate API configuration
      const configValidation = validateAPIConfig()
      if (!configValidation.isValid) {
        throw new Error(`API configuration error: ${configValidation.errors.join(', ')}`)
      }

      const data = await getTestimonials()
      setTestimonials(data || [])
      setRetryCount(0) // Reset retry count on success
    } catch (error) {
      console.error('Error fetching testimonials:', error)
      const errorMessage = getAPIErrorMessage(error)
      setError(errorMessage)
      
      // Retry logic for connection issues
      if (retryAttempt < 3 && isRetryableError(error)) {
        const delay = calculateRetryDelay(retryAttempt)
        setTimeout(() => {
          setRetryCount(retryAttempt + 1)
          fetchTestimonials(retryAttempt + 1)
        }, delay)
        return // Don't set loading to false yet
      }
    } finally {
      if (retryAttempt === 0 || retryAttempt >= 3) {
        setLoading(false)
      }
    }
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData({ ...formData, image: file })
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      let imageUrl = null

      // For now, we'll skip image upload since we don't have a file storage service
      // In the future, you could integrate with AWS S3, Cloudinary, or another service
      if (formData.image) {
        console.log('Image upload not implemented yet. Skipping image...')
        // TODO: Implement image upload to a file storage service
      }

      // Insert testimonial into MySQL
      const testimonialData = {
        name: formData.name,
        role: formData.role,
        content: formData.content,
        rating: formData.rating,
        image_url: imageUrl
      }

      await createTestimonial(testimonialData)

      // Reset form and refresh testimonials
      setFormData({ name: '', role: '', content: '', rating: 5, image: null })
      setImagePreview(null)
      setShowForm(false)
      fetchTestimonials()
    } catch (error) {
      console.error('Error submitting testimonial:', error)
      const errorMessage = getAPIErrorMessage(error)
      alert(`Error al enviar el testimonio: ${errorMessage}`)
    } finally {
      setSubmitting(false)
    }
  }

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
    <section id="testimonios" ref={sectionRef} className="section-container bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Testimonios</span>
          </h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-primary to-primary/60 mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <p className="text-muted-foreground mt-4 text-lg">
            Lo que dicen mis clientes
          </p>
          
          {/* Connection Status Indicator */}
          {isConnected !== null && (
            <motion.div
              className="flex items-center justify-center gap-2 mt-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'} ${isChecking ? 'animate-pulse' : ''}`}></div>
              <span className="text-xs text-muted-foreground">
                {isChecking ? 'Verificando conexión...' : 
                 isConnected ? 'Conectado a API' : 
                 'Sin conexión a API'}
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* Add Testimonial Button */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary"
          >
            {showForm ? 'Cancelar' : 'Agregar Testimonio'}
          </Button>
        </motion.div>

        {/* Testimonial Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-12"
            >
              <div className="glass-effect p-8 rounded-xl max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold mb-6">Comparte tu experiencia</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Nombre
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-foreground"
                      placeholder="Tu nombre"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Rol / Empresa
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-foreground"
                      placeholder="Ej: CEO, Mi Empresa"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Calificación
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, rating: star })}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            size={32}
                            className={star <= formData.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Testimonio
                    </label>
                    <textarea
                      required
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      rows="4"
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-foreground resize-none"
                      placeholder="Cuéntanos tu experiencia..."
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Imagen (opcional)
                    </label>
                    <div className="flex items-center gap-4">
                      <label className="cursor-pointer">
                        <div className="flex items-center gap-2 px-4 py-2 bg-secondary border border-border rounded-lg hover:bg-accent transition-colors">
                          <ImageIcon size={20} />
                          <span>Seleccionar imagen</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                      {imagePreview && (
                        <div className="relative">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, image: null })
                              setImagePreview(null)
                            }}
                            className="absolute -top-2 -right-2 p-1 bg-red-500 rounded-full text-white"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-primary"
                  >
                    {submitting ? 'Enviando...' : 'Enviar Testimonio'}
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonials Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            {retryCount > 0 && (
              <p className="text-muted-foreground mt-4">
                Reintentando conexión... (Intento {retryCount}/3)
              </p>
            )}
          </div>
        ) : error ? (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-effect p-8 rounded-xl max-w-md mx-auto">
              <div className="text-red-500 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Error al cargar testimonios</h3>
              <p className="text-muted-foreground mb-6">{error}</p>
              <div className="space-y-3">
                <Button
                  onClick={() => {
                    setLoading(true)
                    setError(null)
                    fetchTestimonials()
                  }}
                  className="btn-primary w-full"
                >
                  Reintentar
                </Button>
                {error.includes('configuration') && (
                  <div className="text-sm text-muted-foreground space-y-2">
                    <p>Para configurar la API:</p>
                    <ol className="list-decimal list-inside space-y-1 text-xs">
                      <li>Instala las dependencias del servidor:
                        <pre className="bg-secondary p-2 rounded mt-1 text-xs overflow-x-auto">
{`cd server
pnpm install`}
                        </pre>
                      </li>
                      <li>Inicia el servidor API:
                        <pre className="bg-secondary p-2 rounded mt-1 text-xs overflow-x-auto">
{`cd server
pnpm run dev`}
                        </pre>
                      </li>
                      <li>El servidor debe ejecutarse en <code className="bg-secondary px-1 rounded">http://localhost:3001</code></li>
                      <li>Reinicia el servidor de desarrollo del frontend</li>
                    </ol>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ) : testimonials.length === 0 ? (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-muted-foreground text-lg">
              Sé el primero en dejar un testimonio
            </p>
          </motion.div>
        ) : (
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="glass-effect p-6 rounded-xl card-hover"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-start gap-4 mb-4">
                  {testimonial.image_url ? (
                    <img
                      src={testimonial.image_url}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}
                    />
                  ))}
                </div>

                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 text-primary/20" size={32} />
                  <p className="text-muted-foreground leading-relaxed pl-6">
                    {testimonial.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Testimonials

