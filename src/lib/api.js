/**
 * API client para comunicarse con el backend
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

/**
 * Realiza una petición HTTP
 * @param {string} endpoint - Endpoint de la API
 * @param {Object} options - Opciones de fetch
 * @returns {Promise<Object>} - Respuesta de la API
 */
const apiRequest = async (endpoint, options = {}) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}: ${response.statusText}`)
    }

    return data
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error)
    throw error
  }
}

/**
 * Obtiene todos los testimonios
 * @returns {Promise<Array>} - Lista de testimonios
 */
export const getTestimonials = async () => {
  const response = await apiRequest('/testimonials')
  return response.data || []
}

/**
 * Crea un nuevo testimonio
 * @param {Object} testimonial - Datos del testimonio
 * @returns {Promise<Object>} - Testimonio creado
 */
export const createTestimonial = async (testimonial) => {
  const response = await apiRequest('/testimonials', {
    method: 'POST',
    body: JSON.stringify(testimonial)
  })
  return response.data
}

/**
 * Verifica el estado de la conexión
 * @returns {Promise<Object>} - Estado de la conexión
 */
export const checkHealth = async () => {
  const response = await apiRequest('/health')
  return response
}

/**
 * Valida si la configuración de la API está completa
 * @returns {Object} - { isValid: boolean, errors: string[] }
 */
export const validateAPIConfig = () => {
  const errors = []
  
  // La configuración siempre es válida ya que usamos el proxy de Vite
  // El proxy redirige /api/* a localhost:3001 automáticamente
  return {
    isValid: true,
    errors: []
  }
}

/**
 * Verifica si un error es recuperable y debe activar reintentos
 * @param {Error} error - El error a verificar
 * @returns {boolean} - Si el error debe activar reintentos
 */
export const isRetryableError = (error) => {
  const retryableMessages = [
    'fetch',
    'network',
    'connection',
    'timeout',
    'ECONNREFUSED',
    'ETIMEDOUT',
    'ENOTFOUND',
    'ECONNRESET',
    'temporary failure',
    'server has gone away'
  ]
  
  const errorMessage = error.message?.toLowerCase() || ''
  
  return retryableMessages.some(msg => 
    errorMessage.includes(msg.toLowerCase())
  )
}

/**
 * Obtiene un mensaje de error amigable para errores de API
 * @param {Error} error - El error a procesar
 * @returns {string} - Mensaje de error amigable
 */
export const getAPIErrorMessage = (error) => {
  if (!error) return 'Ocurrió un error desconocido'
  
  // Manejar errores específicos de la API
  if (error.message?.includes('fetch')) {
    return 'No se pudo conectar con el servidor. Verifica que el servidor API esté ejecutándose.'
  }
  
  if (error.message?.includes('ECONNREFUSED')) {
    return 'Conexión rechazada. El servidor API no está disponible.'
  }
  
  if (error.message?.includes('timeout')) {
    return 'Tiempo de espera agotado. El servidor no responde.'
  }
  
  if (error.message?.includes('404')) {
    return 'Endpoint no encontrado. Verifica la configuración de la API.'
  }
  
  if (error.message?.includes('500')) {
    return 'Error interno del servidor. Intenta nuevamente más tarde.'
  }
  
  // Retornar el mensaje original si no hay caso específico
  return error.message || 'Ocurrió un error inesperado'
}

/**
 * Calcula el retraso de reintento usando backoff exponencial
 * @param {number} attempt - Número de intento actual (basado en 0)
 * @param {number} baseDelay - Retraso base en milisegundos (por defecto: 1000)
 * @param {number} maxDelay - Retraso máximo en milisegundos (por defecto: 10000)
 * @returns {number} - Retraso en milisegundos
 */
export const calculateRetryDelay = (attempt, baseDelay = 1000, maxDelay = 10000) => {
  const delay = Math.min(baseDelay * Math.pow(2, attempt), maxDelay)
  // Agregar algo de jitter para prevenir el efecto "thundering herd"
  return delay + Math.random() * 1000
}