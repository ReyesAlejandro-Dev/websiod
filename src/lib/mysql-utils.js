/**
 * Utilidades para MySQL y manejo de errores
 */

/**
 * Valida si la configuración de MySQL está completa
 * @returns {Object} - { isValid: boolean, errors: string[] }
 */
export const validateMySQLConfig = () => {
  const errors = []
  
  if (!import.meta.env.VITE_MYSQL_HOST) {
    errors.push('VITE_MYSQL_HOST is not configured')
  }
  
  if (!import.meta.env.VITE_MYSQL_USER) {
    errors.push('VITE_MYSQL_USER is not configured')
  }
  
  if (!import.meta.env.VITE_MYSQL_PASSWORD) {
    errors.push('VITE_MYSQL_PASSWORD is not configured')
  }
  
  if (!import.meta.env.VITE_MYSQL_DATABASE) {
    errors.push('VITE_MYSQL_DATABASE is not configured')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Verifica si un error es recuperable y debe activar reintentos
 * @param {Error} error - El error a verificar
 * @returns {boolean} - Si el error debe activar reintentos
 */
export const isRetryableError = (error) => {
  const retryableMessages = [
    'connection',
    'timeout',
    'network',
    'ECONNREFUSED',
    'ETIMEDOUT',
    'ENOTFOUND',
    'ECONNRESET',
    'temporary failure',
    'server has gone away'
  ]
  
  const errorMessage = error.message?.toLowerCase() || ''
  const errorCode = error.code || ''
  
  return retryableMessages.some(msg => 
    errorMessage.includes(msg.toLowerCase()) || 
    errorCode.includes(msg)
  )
}

/**
 * Obtiene un mensaje de error amigable para errores de MySQL
 * @param {Error} error - El error a procesar
 * @returns {string} - Mensaje de error amigable
 */
export const getMySQLErrorMessage = (error) => {
  if (!error) return 'Ocurrió un error desconocido'
  
  // Manejar códigos de error específicos de MySQL
  switch (error.code) {
    case 'ECONNREFUSED':
      return 'No se pudo conectar al servidor de base de datos. Verifica la configuración.'
    case 'ETIMEDOUT':
      return 'Tiempo de espera agotado. El servidor no responde.'
    case 'ENOTFOUND':
      return 'No se pudo encontrar el servidor de base de datos.'
    case 'ER_ACCESS_DENIED_ERROR':
      return 'Acceso denegado. Verifica las credenciales de la base de datos.'
    case 'ER_BAD_DB_ERROR':
      return 'La base de datos especificada no existe.'
    case 'ER_NO_SUCH_TABLE':
      return 'La tabla no existe. Se creará automáticamente.'
    case 'ER_DUP_ENTRY':
      return 'Ya existe un registro con estos datos.'
    default:
      break
  }
  
  // Manejar mensajes de error específicos
  if (error.message?.includes('SSL')) {
    return 'Error de conexión SSL. Verifica la configuración SSL.'
  }
  
  if (error.message?.includes('authentication')) {
    return 'Error de autenticación. Verifica las credenciales.'
  }
  
  if (error.message?.includes('timeout')) {
    return 'Tiempo de espera agotado. Intenta nuevamente.'
  }
  
  if (error.message?.includes('connection')) {
    return 'Error de conexión. Verifica la configuración de red.'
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

/**
 * Formatea la fecha para MySQL
 * @param {Date} date - Fecha a formatear
 * @returns {string} - Fecha formateada para MySQL
 */
export const formatDateForMySQL = (date = new Date()) => {
  return date.toISOString().slice(0, 19).replace('T', ' ')
}

/**
 * Sanitiza una cadena para prevenir inyección SQL
 * @param {string} str - Cadena a sanitizar
 * @returns {string} - Cadena sanitizada
 */
export const sanitizeString = (str) => {
  if (typeof str !== 'string') return str
  return str.replace(/['"\\]/g, '\\$&')
}