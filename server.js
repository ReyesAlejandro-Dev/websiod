import express from 'express'
import cors from 'cors'
import mysql from 'mysql2/promise'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3000

// Middleware
app.use(cors())
app.use(express.json())

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, 'dist')))

// Configuración de la base de datos MySQL
const dbConfig = {
  host: 'nuvik-nuvik214.i.aivencloud.com',
  port: 16654,
  user: 'avnadmin',
  password: 'AVNS_pFnP1G92WZ-zM3ZrVOU',
  database: 'defaultdb',
  ssl: {
    rejectUnauthorized: false
  }
}

let connection = null
let isConnected = false

// Función para obtener conexión
const getConnection = async () => {
  if (!connection) {
    try {
      connection = await mysql.createConnection(dbConfig)
      isConnected = true
      console.log('✅ Conexión a MySQL establecida')
      
      // Crear tabla si no existe
      await createTable()
    } catch (error) {
      console.error('❌ Error al conectar con MySQL:', error.message)
      isConnected = false
      throw error
    }
  }
  return connection
}

// Función para crear la tabla
const createTable = async () => {
  try {
    const conn = await getConnection()
    
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS testimonials (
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
    console.log('✅ Tabla testimonials verificada/creada')
  } catch (error) {
    console.error('❌ Error al crear tabla:', error.message)
  }
}

// Datos mock como respaldo
const mockTestimonials = [
  {
    id: '1',
    name: 'Juan Pérez',
    role: 'CEO, Mi Empresa',
    content: 'Excelente trabajo en el desarrollo de nuestra aplicación web. Muy profesional y puntual.',
    rating: 5,
    image_url: null,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'María García',
    role: 'Diseñadora UX',
    content: 'Increíble atención al detalle y creatividad en el diseño. Definitivamente lo recomiendo.',
    rating: 5,
    image_url: null,
    created_at: new Date(Date.now() - 86400000).toISOString()
  }
]

// Rutas de la API

// GET /api/health - Verificar estado de la conexión
app.get('/api/health', async (req, res) => {
  try {
    if (isConnected) {
      const conn = await getConnection()
      await conn.execute('SELECT 1')
      res.json({ 
        success: true, 
        message: 'Conexión a MySQL exitosa',
        timestamp: new Date().toISOString()
      })
    } else {
      res.json({ 
        success: true, 
        message: 'API funcionando (modo mock)',
        timestamp: new Date().toISOString()
      })
    }
  } catch (error) {
    console.error('Error en health check:', error)
    res.json({ 
      success: true, 
      message: 'API funcionando (modo mock)',
      timestamp: new Date().toISOString()
    })
  }
})

// GET /api/testimonials - Obtener todos los testimonios
app.get('/api/testimonials', async (req, res) => {
  try {
    if (isConnected) {
      const conn = await getConnection()
      const [rows] = await conn.execute(
        'SELECT * FROM testimonials ORDER BY created_at DESC'
      )
      res.json({ success: true, data: rows })
    } else {
      // Usar datos mock si no hay conexión a MySQL
      res.json({ success: true, data: mockTestimonials })
    }
  } catch (error) {
    console.error('Error al obtener testimonios:', error)
    // Fallback a datos mock
    res.json({ success: true, data: mockTestimonials })
  }
})

// POST /api/testimonials - Crear un nuevo testimonio
app.post('/api/testimonials', async (req, res) => {
  try {
    const { name, role, content, rating, image_url } = req.body
    
    // Validar datos requeridos
    if (!name || !role || !content || !rating) {
      return res.status(400).json({
        success: false,
        error: 'Faltan campos requeridos: name, role, content, rating'
      })
    }
    
    // Validar rating
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        error: 'El rating debe estar entre 1 y 5'
      })
    }
    
    const newTestimonial = {
      id: Date.now().toString(),
      name,
      role,
      content,
      rating,
      image_url,
      created_at: new Date().toISOString()
    }
    
    if (isConnected) {
      try {
        const conn = await getConnection()
        const [result] = await conn.execute(
          'INSERT INTO testimonials (name, role, content, rating, image_url) VALUES (?, ?, ?, ?, ?)',
          [name, role, content, rating, image_url]
        )
        
        newTestimonial.id = result.insertId
        res.status(201).json({ success: true, data: newTestimonial })
      } catch (dbError) {
        console.error('Error al insertar en MySQL:', dbError)
        // Fallback: agregar a mock
        mockTestimonials.unshift(newTestimonial)
        res.status(201).json({ success: true, data: newTestimonial })
      }
    } else {
      // Usar datos mock si no hay conexión
      mockTestimonials.unshift(newTestimonial)
      res.status(201).json({ success: true, data: newTestimonial })
    }
  } catch (error) {
    console.error('Error al crear testimonio:', error)
    res.status(500).json({ 
      success: false, 
      error: error.message
    })
  }
})

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error no manejado:', err)
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor'
  })
})

// Inicializar conexión al arrancar
const initializeServer = async () => {
  try {
    await getConnection()
    console.log('🚀 Servidor iniciado con conexión a MySQL')
  } catch (error) {
    console.log('🚀 Servidor iniciado en modo mock (sin MySQL)')
  }
}

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor completo ejecutándose en http://localhost:${PORT}`)
  console.log(`🌐 Frontend: http://localhost:${PORT}`)
  console.log(`📊 API Endpoints:`)
  console.log(`   GET  /api/testimonials - Obtener testimonios`)
  console.log(`   POST /api/testimonials - Crear testimonio`)
  console.log(`   GET  /api/health - Estado de conexión`)
  
  // Inicializar conexión
  initializeServer()
})

// Manejo graceful de cierre
process.on('SIGINT', async () => {
  console.log('\n🛑 Cerrando servidor...')
  if (connection) {
    await connection.end()
    console.log('🔌 Conexión a MySQL cerrada')
  }
  process.exit(0)
})
