import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { validateSupabaseConfig } from '../lib/supabase-utils'

/**
 * Hook to monitor Supabase connection status
 * @returns {Object} - { isConnected, isChecking, lastChecked, checkConnection }
 */
export const useSupabaseConnection = () => {
  const [isConnected, setIsConnected] = useState(null) // null = unknown, true = connected, false = disconnected
  const [isChecking, setIsChecking] = useState(false)
  const [lastChecked, setLastChecked] = useState(null)

  const checkConnection = useCallback(async () => {
    setIsChecking(true)
    
    try {
      // First check configuration
      const configValidation = validateSupabaseConfig()
      if (!configValidation.isValid) {
        setIsConnected(false)
        setLastChecked(new Date())
        return false
      }

      // Test connection with a simple query
      const { error } = await supabase
        .from('testimonials')
        .select('id')
        .limit(1)
      
      if (error) {
        setIsConnected(false)
      } else {
        setIsConnected(true)
      }
    } catch (error) {
      console.error('Connection check failed:', error)
      setIsConnected(false)
    } finally {
      setIsChecking(false)
      setLastChecked(new Date())
    }
    
    return isConnected
  }, [isConnected])

  // Check connection on mount
  useEffect(() => {
    checkConnection()
  }, [checkConnection])

  // Set up periodic connection checks (every 30 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isChecking) {
        checkConnection()
      }
    }, 30000) // 30 seconds

    return () => clearInterval(interval)
  }, [checkConnection, isChecking])

  return {
    isConnected,
    isChecking,
    lastChecked,
    checkConnection
  }
}