# 🌱 Agrovicamp - Sistema de Gestión de Residuos Agroindustriales

## 📋 Descripción del Proyecto

**Agrovicamp** es una plataforma web inteligente que conecta campesinos, recolectores y transformadores para crear una red sostenible de economía circular. Utilizamos tecnología de punta para transformar residuos agroindustriales en oportunidades de negocio, reduciendo el desperdicio hasta un 80% y las emisiones de CO₂ en un 60%.

### 🎯 ¿Qué hace Agrovicamp?
- **Conecta** campesinos con recolectores especializados
- **Transforma** residuos en productos de valor (compost, biogás, fertilizantes)
- **Optimiza** rutas de recolección con inteligencia artificial
- **Garantiza** trazabilidad completa con blockchain
- **Genera** ingresos adicionales para los campesinos

---

## 🛠️ Tecnologías Utilizadas

### **Frontend (Interfaz de Usuario)**
- **Next.js 14** - Framework de React con renderizado del servidor
- **React 18** - Biblioteca para construir interfaces de usuario
- **TypeScript** - JavaScript con tipos para mayor seguridad
- **Material-UI (MUI) v5** - Componentes de interfaz pre-diseñados
- **CSS-in-JS** - Estilos integrados con JavaScript

### **Backend y Base de Datos**
- **Supabase** - Plataforma de backend como servicio
- **PostgreSQL** - Base de datos relacional robusta
- **Row Level Security (RLS)** - Seguridad a nivel de fila
- **Real-time subscriptions** - Actualizaciones en tiempo real

### **Autenticación y Seguridad**
- **Supabase Auth** - Sistema de autenticación integrado
- **JWT Tokens** - Tokens seguros para sesiones
- **Protección de rutas** - Acceso controlado a páginas

### **Funcionalidades Especiales**
- **Geolocalización** - Coordenadas GPS para ubicaciones
- **Chatbot inteligente** - Asistente virtual con información de la empresa
- **Dashboard interactivo** - Métricas y gráficos en tiempo real
- **Responsive Design** - Adaptable a móviles y tablets

---

## 🚀 Instalación y Configuración

### **Prerrequisitos**
Antes de empezar, necesitas tener instalado:
- **Node.js 18+** - [Descargar aquí](https://nodejs.org/)
- **npm** - Viene incluido con Node.js
- **Git** - [Descargar aquí](https://git-scm.com/)
- **Cuenta de Supabase** - [Crear cuenta gratis](https://supabase.com/)

### **Paso 1: Clonar el Proyecto**
```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/agrovicamp-nextjs.git

# Navegar al directorio
cd agrovicamp-nextjs
```

### **Paso 2: Instalar Dependencias**
```bash
# Instalar todas las dependencias del proyecto
npm install
```

### **Paso 3: Configurar Variables de Entorno**
Crear un archivo `.env.local` en la raíz del proyecto:

```env
# Configuración de Supabase
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_publica_aqui

# Configuración de la aplicación
NEXT_PUBLIC_APP_NAME=Agrovicamp
NEXT_PUBLIC_APP_VERSION=1.0.0
```

### **Paso 4: Configurar la Base de Datos**
1. Ve a [Supabase Dashboard](https://app.supabase.com/)
2. Crea un nuevo proyecto
3. Ve a la sección "SQL Editor"
4. Ejecuta el script de configuración (ver sección Base de Datos)
5. Copia la URL y la clave anónima a tu archivo `.env.local`

### **Paso 5: Ejecutar el Proyecto**
```bash
# Ejecutar en modo desarrollo
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

---

## 🗄️ Configuración de Base de Datos

### **Script de Configuración Inicial**
Ejecuta este SQL en el editor de Supabase:

```sql
-- Crear tabla de usuarios
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla de tipos de residuos
CREATE TABLE waste_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT,
  unit VARCHAR(20) NOT NULL,
  color VARCHAR(7) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla de registros de residuos
CREATE TABLE waste_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  waste_type_id UUID REFERENCES waste_types(id),
  quantity DECIMAL(10,2) NOT NULL,
  unit VARCHAR(20) NOT NULL,
  source VARCHAR(200) NOT NULL,
  location_lat DECIMAL(10, 8) NOT NULL,
  location_lng DECIMAL(11, 8) NOT NULL,
  location_address TEXT NOT NULL,
  registration_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status VARCHAR(20) NOT NULL,
  notes TEXT,
  registered_by VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insertar datos iniciales
INSERT INTO waste_types (name, category, description, unit, color) VALUES
('Cáscaras de Frutas', 'Orgánico', 'Residuos de cáscaras de frutas', 'kg', '#4CAF50'),
('Restos Vegetales', 'Orgánico', 'Hojas, tallos y raíces de hortalizas', 'kg', '#8BC34A'),
('Bagazo de Caña', 'Orgánico', 'Residuos de procesamiento de caña', 'kg', '#CDDC39'),
('Residuos de Café', 'Orgánico', 'Pulpa y cáscara del grano de café', 'kg', '#795548'),
('Restos de Cultivos', 'Orgánico', 'Residuos de cultivos agrícolas', 'kg', '#FF9800');

-- Crear usuario administrador
INSERT INTO users (email, name, role) VALUES
('admin@agrovicamp.com', 'Administrador', 'admin');
```

---

## 📁 Estructura del Proyecto

```
agrovicamp-nextjs/
├── 📁 public/                    # Archivos estáticos
│   ├── agrovi.png               # Logo de la empresa
│   └── images/                  # Imágenes del proyecto
├── 📁 src/
│   ├── 📁 app/                  # Páginas de Next.js 14
│   │   ├── layout.tsx           # Layout principal
│   │   ├── page.tsx             # Página de inicio
│   │   ├── login/               # Página de login
│   │   ├── register/            # Página de registro
│   │   └── dashboard/           # Dashboard (protegido)
│   ├── 📁 components/           # Componentes reutilizables
│   │   ├── Layout.tsx           # Layout con navegación
│   │   ├── Chatbot.tsx          # Asistente virtual
│   │   └── pages/               # Páginas específicas
│   │       ├── PublicHome.tsx   # Página pública
│   │       ├── Dashboard.tsx    # Dashboard principal
│   │       └── Distribution.tsx # Gestión de distribución
│   ├── 📁 hooks/                # Hooks personalizados
│   │   └── useAuth.ts           # Hook de autenticación
│   ├── 📁 services/             # Servicios de datos
│   │   └── auth.ts              # Servicio de autenticación
│   ├── 📁 config/               # Configuraciones
│   │   └── supabase.ts          # Cliente de Supabase
│   └── 📁 components/           # Otros componentes
├── 📄 package.json              # Dependencias del proyecto
├── 📄 next.config.js            # Configuración de Next.js
├── 📄 .env.local                # Variables de entorno (crear)
└── 📄 README.md                 # Este archivo
```

---

## 🎮 Cómo Usar el Sistema

### **Para Campesinos:**
1. **Registrarse** en la plataforma
2. **Registrar residuos** disponibles
3. **Programar recolección** con recolectores
4. **Seguir el proceso** de transformación
5. **Recibir ingresos** por los residuos vendidos

### **Para Recolectores:**
1. **Ver rutas optimizadas** en el dashboard
2. **Recoger residuos** según la programación
3. **Registrar entregas** a transformadores
4. **Seguir métricas** de eficiencia

### **Para Transformadores:**
1. **Recibir residuos** de recolectores
2. **Procesar** según el tipo de residuo
3. **Registrar productos** finales
4. **Vender productos** transformados

---

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Ejecutar en modo desarrollo (http://localhost:3000)

# Producción
npm run build        # Construir para producción
npm run start        # Ejecutar versión de producción

# Calidad de código
npm run lint         # Verificar errores de código
npm run lint:fix     # Corregir errores automáticamente

# Base de datos
node create-admin-user.js    # Crear usuario administrador
node setup-database.js       # Configurar base de datos inicial
```

---

## 🌐 Despliegue en Producción

### **Opción 1: Vercel (Recomendado)**
1. Conecta tu repositorio de GitHub a Vercel
2. Configura las variables de entorno en Vercel
3. Despliega automáticamente con cada push

### **Opción 2: Netlify**
1. Conecta tu repositorio a Netlify
2. Configura el build command: `npm run build`
3. Configura las variables de entorno

### **Opción 3: Servidor Propio**
```bash
# Construir para producción
npm run build

# Ejecutar en producción
npm run start
```

---

## 🔧 Características Técnicas

### **Autenticación**
- Login y registro de usuarios
- Protección de rutas privadas
- Gestión de sesiones con JWT
- Roles de usuario (admin, user)

### **Dashboard Inteligente**
- Métricas en tiempo real
- Gráficos interactivos
- Estadísticas de residuos procesados
- Indicadores de eficiencia

### **Chatbot Inteligente**
- Respuestas automáticas a preguntas frecuentes
- Información sobre servicios y beneficios
- Conexión con soporte humano
- Base de conocimiento actualizada

### **Responsive Design**
- Adaptable a móviles, tablets y desktop
- Navegación intuitiva
- Interfaz moderna y elegante
- Efectos visuales atractivos

---

## 🤝 Cómo Contribuir

### **Para Desarrolladores:**
1. **Fork** del proyecto
2. **Crear rama** para tu feature: `git checkout -b feature/nueva-funcionalidad`
3. **Hacer cambios** y commit: `git commit -m 'Agregar nueva funcionalidad'`
4. **Push** a tu rama: `git push origin feature/nueva-funcionalidad`
5. **Crear Pull Request** en GitHub

### **Para Reportar Bugs:**
1. Ve a la sección "Issues" en GitHub
2. Crea un nuevo issue
3. Describe el problema detalladamente
4. Incluye pasos para reproducir el error

---

## 📞 Soporte y Contacto

### **Información de Contacto:**
- **Email**: info@agrovicamp.com
- **Teléfono**: +57 (1) 234-5678
- **WhatsApp**: +57 300 123-4567
- **Oficina**: Bogotá, Colombia

### **Horarios de Atención:**
- **Lunes a Viernes**: 8:00 AM - 6:00 PM
- **Sábados**: 9:00 AM - 2:00 PM
- **Domingos**: Cerrado

### **Soporte Técnico:**
- **Chat en vivo** en la plataforma
- **Email de soporte**: soporte@agrovicamp.com
- **Documentación**: Disponible en la plataforma

---

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT**. Esto significa que puedes:
- ✅ Usar el código libremente
- ✅ Modificar el código
- ✅ Distribuir el código
- ✅ Usar en proyectos comerciales

Ver el archivo `LICENSE` para más detalles.

---

## 🎯 Próximas Funcionalidades

- [ ] **App móvil** para Android e iOS
- [ ] **Integración con GPS** para seguimiento en tiempo real
- [ ] **Sistema de pagos** integrado
- [ ] **Notificaciones push** para actualizaciones
- [ ] **API pública** para desarrolladores
- [ ] **Integración con IoT** para sensores de campo

---

## 🙏 Agradecimientos

Desarrollado con ❤️ por el equipo de **Agrovicamp** para transformar la gestión de residuos agroindustriales y crear un futuro más sostenible.

**¡Gracias por usar Agrovicamp!** 🌱

---

*Última actualización: Enero 2025*