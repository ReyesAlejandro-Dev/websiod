import mysql from 'mysql2/promise'

// Configuración de la base de datos MySQL
const dbConfig = {
  host: import.meta.env.VITE_MYSQL_HOST || 'nuvik-nuvik214.i.aivencloud.com',
  port: import.meta.env.VITE_MYSQL_PORT || 16654,
  user: import.meta.env.VITE_MYSQL_USER || 'avnadmin',
  password: import.meta.env.VITE_MYSQL_PASSWORD || 'AVNS_pFnP1G92WZ-zM3ZrVOU',
  database: import.meta.env.VITE_MYSQL_DATABASE || 'defaultdb',
  ssl: {
    rejectUnauthorized: false
  },
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
}

let connection = null

/**
 * Obtiene una conexión a la base de datos MySQL
 * @returns {Promise<mysql.Connection>}
 */
export const getConnection = async () => {
  if (!connection) {
    try {
      connection = await mysql.createConnection(dbConfig)
      console.log('✅ Conexión a MySQL establecida correctamente')
    } catch (error) {
      console.error('❌ Error al conectar con MySQL:', error)
      throw error
    }
  }
  return connection
}

/**
 * Cierra la conexión a la base de datos
 */
export const closeConnection = async () => {
  if (connection) {
    await connection.end()
    connection = null
    console.log('🔌 Conexión a MySQL cerrada')
  }
}

/**
 * Verifica si la base de datos existe y la crea si no existe
 */
export const ensureDatabaseExists = async () => {
  try {
    // Crear conexión sin especificar base de datos
    const tempConfig = { ...dbConfig }
    delete tempConfig.database
    
    const tempConnection = await mysql.createConnection(tempConfig)
    
    // Verificar si la base de datos existe
    const [databases] = await tempConnection.execute(
      'SHOW DATABASES LIKE ?',
      [dbConfig.database]
    )
    
    if (databases.length === 0) {
      console.log(`📦 Creando base de datos: ${dbConfig.database}`)
      await tempConnection.execute(`CREATE DATABASE \`${dbConfig.database}\``)
      console.log(`✅ Base de datos ${dbConfig.database} creada exitosamente`)
    } else {
      console.log(`✅ Base de datos ${dbConfig.database} ya existe`)
    }
    
    await tempConnection.end()
  } catch (error) {
    console.error('❌ Error al verificar/crear base de datos:', error)
    throw error
  }
}

/**
 * Verifica si la tabla de testimonios existe y la crea si no existe
 */
export const ensureTestimonialsTableExists = async () => {
  try {
    const conn = await getConnection()
    
    // Verificar si la tabla existe
    const [tables] = await conn.execute(
      'SHOW TABLES LIKE ?',
      ['testimonials']
    )
    
    if (tables.length === 0) {
      console.log('📋 Creando tabla testimonials...')
      
      const createTableSQL = `
        CREATE TABLE testimonials (
          id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
          name VARCHAR(255) NOT NULL,
          role VARCHAR(255) NOT NULL,
          content TEXT NOT NULL,
          rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
          image_url TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `
      
      await conn.execute(createTableSQL)
      console.log('✅ Tabla testimonials creada exitosamente')
    } else {
      console.log('✅ Tabla testimonials ya existe')
    }
  } catch (error) {
    console.error('❌ Error al verificar/crear tabla testimonials:', error)
    throw error
  }
}

/**
 * Inicializa la base de datos completa (base de datos + tabla)
 */
export const initializeDatabase = async () => {
  try {
    console.log('🚀 Inicializando base de datos MySQL...')
    await ensureDatabaseExists()
    await ensureTestimonialsTableExists()
    console.log('✅ Base de datos MySQL inicializada correctamente')
  } catch (error) {
    console.error('❌ Error al inicializar base de datos:', error)
    throw error
  }
}

/**
 * Obtiene todos los testimonios
 * @returns {Promise<Array>}
 */
export const getTestimonials = async () => {
  try {
    const conn = await getConnection()
    const [rows] = await conn.execute(
      'SELECT * FROM testimonials ORDER BY created_at DESC'
    )
    return rows
  } catch (error) {
    console.error('❌ Error al obtener testimonios:', error)
    throw error
  }
}

/**
 * Inserta un nuevo testimonio
 * @param {Object} testimonial - Datos del testimonio
 * @returns {Promise<Object>}
 */
export const insertTestimonial = async (testimonial) => {
  try {
    const conn = await getConnection()
    const { name, role, content, rating, image_url } = testimonial
    
    const [result] = await conn.execute(
      'INSERT INTO testimonials (name, role, content, rating, image_url) VALUES (?, ?, ?, ?, ?)',
      [name, role, content, rating, image_url]
    )
    
    return {
      id: result.insertId,
      ...testimonial,
      created_at: new Date()
    }
  } catch (error) {
    console.error('❌ Error al insertar testimonio:', error)
    throw error
  }
}

/**
 * Verifica la conexión a la base de datos
 * @returns {Promise<boolean>}
 */
export const testConnection = async () => {
  try {
    const conn = await getConnection()
    await conn.execute('SELECT 1')
    return true
  } catch (error) {
    console.error('❌ Error en test de conexión:', error)
    return false
  }
}