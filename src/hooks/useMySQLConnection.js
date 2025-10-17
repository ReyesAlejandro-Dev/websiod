import { useState, useEffect, useCallback } from 'react'
import { testConnection, initializeDatabase } from '../lib/mysql'
import { validateMySQLConfig } from '../lib/mysql-utils'

/**
 * Hook para monitorear el estado de la conexión MySQL
 * @returns {Object} - { isConnected, isChecking, lastChecked, checkConnection, isInitialized }
 */
export const useMySQLConnection = () => {
  const [isConnected, setIsConnected] = useState(null) // null = desconocido, true = conectado, false = desconconectado
  const [isChecking, setIsChecking] = useState(false)
  const [lastChecked, setLastChecked] = useState(null)
  const [isInitialized, setIsInitialized] = useState(false)

  const checkConnection = useCallback(async () => {
    setIsChecking(true)
    
    try {
      // Primero verificar configuración
      const configValidation = validateMySQLConfig()
      if (!configValidation.isValid) {
        setIsConnected(false)
        setLastChecked(new Date())
        return false
      }

      // Inicializar base de datos si no está inicializada
      if (!isInitialized) {
        console.log('🔧 Inicializando base de datos MySQL...')
        await initializeDatabase()
        setIsInitialized(true)
        console.log('✅ Base de datos MySQL inicializada')
      }

      // Probar conexión
      const connected = await testConnection()
      setIsConnected(connected)
    } catch (error) {
      console.error('Error en verificación de conexión:', error)
      setIsConnected(false)
    } finally {
      setIsChecking(false)
      setLastChecked(new Date())
    }
    
    return isConnected
  }, [isConnected, isInitialized])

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
    checkConnection,
    isInitialized
  }
}