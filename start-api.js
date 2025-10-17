#!/usr/bin/env node

import { spawn } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

console.log('🚀 Iniciando servidor API...')

const serverProcess = spawn('node', ['index.js'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit',
  shell: true
})

serverProcess.on('close', (code) => {
  console.log(`Servidor API terminó con código ${code}`)
})

process.on('SIGINT', () => {
  console.log('\n🛑 Cerrando servidor API...')
  serverProcess.kill()
  process.exit(0)
})