import { useState, useEffect, useCallback } from 'react'
import { checkHealth } from '../lib/api'
import { validateAPIConfig } from '../lib/api'

/**
 * Hook para monitorear el estado de la conexión API
 * @returns {Object} - { isConnected, isChecking, lastChecked, checkConnection }
 */
export const useAPIConnection = () => {
  const [isConnected, setIsConnected] = useState(null) // null = desconocido, true = conectado, false = desconconectado
  const [isChecking, setIsChecking] = useState(false)
  const [lastChecked, setLastChecked] = useState(null)

  const checkConnection = useCallback(async () => {
    setIsChecking(true)
    
    try {
      // Primero verificar configuración
      const configValidation = validateAPIConfig()
      if (!configValidation.isValid) {
        setIsConnected(false)
        setLastChecked(new Date())
        return false
      }

      // Probar conexión con el endpoint de health
      await checkHealth()
      setIsConnected(true)
    } catch (error) {
      console.error('Error en verificación de conexión API:', error)
      setIsConnected(false)
    } finally {
      setIsChecking(false)
      setLastChecked(new Date())
    }
    
    return isConnected
  }, [isConnected])

  // Verificar conexión al montar
  useEffect(() => {
    checkConnection()
  }, [checkConnection])

  // Configurar verificaciones periódicas de conexión (cada 30 segundos)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isChecking) {
        checkConnection()
      }
    }, 30000) // 30 segundos

    return () => clearInterval(interval)
  }, [checkConnection, isChecking])

  return {
    isConnected,
    isChecking,
    lastChecked,
    checkConnection
  }
}