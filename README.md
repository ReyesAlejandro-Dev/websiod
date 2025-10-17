# Portfolio Profesional - Reyes Alejandro

Portfolio web profesional y elegante con diseño moderno, animaciones avanzadas, modo oscuro/claro y sección de testimonios con Supabase.

## 🚀 Características

- **Diseño Profesional y Elegante**: Paleta de colores sofisticada con tonos oscuros y efectos premium
- **Modo Oscuro/Claro**: Cambio dinámico entre temas con persistencia en localStorage
- **Animaciones Avanzadas**: Transiciones suaves y efectos de scroll con Framer Motion
- **Testimonios Dinámicos**: Sistema de testimonios con MySQL que permite a los usuarios:
  - Agregar testimonios con nombre, rol, calificación y contenido
  - Ver testimonios en tiempo real
  - Inicialización automática de base de datos
- **Totalmente Responsivo**: Diseño adaptable a todos los dispositivos
- **Efectos de Vidrio (Glass Effect)**: Elementos con efecto glassmorphism
- **Optimizado para SEO**: Meta tags y estructura semántica

## 🛠️ Tecnologías Utilizadas

- **React 19** - Framework de JavaScript
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de CSS
- **Framer Motion** - Librería de animaciones
- **MySQL** - Base de datos para testimonios (Aiven)
- **Lucide React** - Iconos
- **shadcn/ui** - Componentes de UI

## 📦 Instalación

1. Clona el repositorio:
\`\`\`bash
git clone <url-del-repositorio>
cd portfolio-enhanced
\`\`\`

2. Instala las dependencias:
\`\`\`bash
pnpm install
\`\`\`

3. Instala la dependencia de MySQL:
\`\`\`bash
pnpm add mysql2
\`\`\`

4. Configura las variables de entorno:
\`\`\`bash
# Crea un archivo .env en la raíz del proyecto
\`\`\`

5. Edita el archivo \`.env\` con tus credenciales de MySQL:
\`\`\`env
VITE_MYSQL_HOST=nuvik-nuvik214.i.aivencloud.com
VITE_MYSQL_PORT=16654
VITE_MYSQL_USER=avnadmin
VITE_MYSQL_PASSWORD=AVNS_pFnP1G92WZ-zM3ZrVOU
VITE_MYSQL_DATABASE=defaultdb
\`\`\`

## 🗄️ Configuración de MySQL

### Inicialización Automática

La aplicación se encarga automáticamente de:

- ✅ **Conectar a MySQL**: Se conecta a tu instancia MySQL en Aiven
- ✅ **Verificar base de datos**: Verifica que \`defaultdb\` existe
- ✅ **Crear tabla**: Crea automáticamente la tabla \`testimonials\` si no existe
- ✅ **Configurar SSL**: Usa SSL requerido para conexiones seguras

### Estructura de la Tabla

La tabla \`testimonials\` se crea automáticamente con:

\`\`\`sql
CREATE TABLE testimonials (
  id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
\`\`\`

### Características

- **Conexión automática**: Se conecta al cargar la página
- **Verificación de esquema**: Verifica y crea la base de datos/tabla automáticamente
- **Manejo de errores**: Muestra errores amigables con opciones de reintento
- **Indicador de estado**: Muestra el estado de conexión en tiempo real
- **Reintentos automáticos**: Reintenta conexiones fallidas con backoff exponencial

## 🚀 Uso

### Desarrollo

Inicia el servidor de desarrollo:
\`\`\`bash
pnpm run dev
\`\`\`

El sitio estará disponible en \`http://localhost:5173\`

### Producción

Construye el proyecto para producción:
\`\`\`bash
pnpm run build
\`\`\`

Previsualiza la build de producción:
\`\`\`bash
pnpm run preview
\`\`\`

## 📝 Personalización

### Cambiar información personal

Edita los componentes en \`src/components/\` para actualizar:
- Nombre y descripción en \`Hero.jsx\`
- Información de contacto en \`Contact.jsx\` y \`Footer.jsx\`
- Enlaces de redes sociales en \`Navbar.jsx\`, \`Hero.jsx\` y \`Footer.jsx\`
- Proyectos en \`Projects.jsx\`
- Habilidades en \`Skills.jsx\`
- Servicios en \`Services.jsx\`

### Cambiar colores del tema

Los colores se definen en \`src/App.css\` usando variables CSS. Puedes modificar:
- Modo claro: Variables en \`:root\`
- Modo oscuro: Variables en \`.dark\`

## 📱 Secciones del Portfolio

1. **Inicio (Hero)**: Presentación principal con foto de perfil y enlaces sociales
2. **Sobre Mí**: Información personal y estadísticas
3. **Por Qué Elegirme**: Razones para trabajar conmigo
4. **Servicios**: Lista de servicios ofrecidos
5. **Habilidades**: Tecnologías y herramientas que domino
6. **Proyectos**: Portafolio de trabajos realizados
7. **Testimonios**: Opiniones de clientes (con Supabase)
8. **Contacto**: Formulario y información de contacto
9. **Footer**: Enlaces rápidos y redes sociales

## 🎨 Características de Diseño

- **Paleta de colores profesional**: Tonos morados/azules con gradientes sutiles
- **Glassmorphism**: Efectos de vidrio en tarjetas y componentes
- **Animaciones suaves**: Transiciones y efectos de hover en todos los elementos
- **Scroll animations**: Elementos que aparecen al hacer scroll
- **Micro-interacciones**: Feedback visual en botones y enlaces
- **Tipografía jerárquica**: Uso estratégico de tamaños y pesos de fuente

## 📄 Licencia

Este proyecto es de uso personal. Siéntete libre de usarlo como base para tu propio portfolio.

## 👤 Autor

**Reyes Alejandro**
- GitHub: [@ReyesAlejandro-Dev](https://github.com/ReyesAlejandro-Dev)
- Email: reyesalejandrorodriguez1b@gmail.com

---

Hecho con ❤️ y React

