/**
 * Utility functions for Supabase configuration and error handling
 */

/**
 * Validates if Supabase is properly configured
 * @returns {Object} - { isValid: boolean, errors: string[] }
 */
export const validateSupabaseConfig = () => {
  const errors = []
  
  if (!import.meta.env.VITE_SUPABASE_URL) {
    errors.push('VITE_SUPABASE_URL is not configured')
  } else if (!import.meta.env.VITE_SUPABASE_URL.startsWith('https://')) {
    errors.push('VITE_SUPABASE_URL must be a valid HTTPS URL')
  }
  
  if (!import.meta.env.VITE_SUPABASE_ANON_KEY) {
    errors.push('VITE_SUPABASE_ANON_KEY is not configured')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Checks if an error is a connection-related error that should trigger retry
 * @param {Error} error - The error to check
 * @returns {boolean} - Whether the error should trigger a retry
 */
export const isRetryableError = (error) => {
  const retryableMessages = [
    '503',
    'Service Unavailable',
    'connection',
    'network',
    'timeout',
    'PGRST002' // Database connection issue
  ]
  
  const errorMessage = error.message?.toLowerCase() || ''
  const errorCode = error.code || ''
  
  return retryableMessages.some(msg => 
    errorMessage.includes(msg.toLowerCase()) || 
    errorCode.includes(msg)
  )
}

/**
 * Gets a user-friendly error message for Supabase errors
 * @param {Error} error - The error to process
 * @returns {string} - User-friendly error message
 */
export const getSupabaseErrorMessage = (error) => {
  if (!error) return 'An unknown error occurred'
  
  // Handle specific Supabase error codes
  switch (error.code) {
    case 'PGRST002':
      return 'Database connection issue. The service is temporarily unavailable.'
    case 'PGRST301':
      return 'The testimonials table does not exist. Please check your database setup.'
    case 'PGRST116':
      return 'The requested resource was not found.'
    case 'PGRST301':
      return 'Permission denied. Please check your database policies.'
    default:
      break
  }
  
  // Handle HTTP status codes
  if (error.message?.includes('503')) {
    return 'Service temporarily unavailable. Please try again later.'
  }
  
  if (error.message?.includes('401')) {
    return 'Authentication error. Please check your Supabase API key.'
  }
  
  if (error.message?.includes('403')) {
    return 'Access denied. Please check your database permissions.'
  }
  
  if (error.message?.includes('404')) {
    return 'The requested resource was not found.'
  }
  
  if (error.message?.includes('JWT')) {
    return 'Authentication error. Please check your Supabase API key.'
  }
  
  // Return the original error message if no specific case matches
  return error.message || 'An unexpected error occurred'
}

/**
 * Calculates retry delay using exponential backoff
 * @param {number} attempt - Current attempt number (0-based)
 * @param {number} baseDelay - Base delay in milliseconds (default: 1000)
 * @param {number} maxDelay - Maximum delay in milliseconds (default: 10000)
 * @returns {number} - Delay in milliseconds
 */
export const calculateRetryDelay = (attempt, baseDelay = 1000, maxDelay = 10000) => {
  const delay = Math.min(baseDelay * Math.pow(2, attempt), maxDelay)
  // Add some jitter to prevent thundering herd
  return delay + Math.random() * 1000
}