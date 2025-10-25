/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
  },
  // Configuración del servidor de desarrollo
  devServer: {
    port: 3000,
  },
  // Configuración para producción
  env: {
    PORT: '3000',
  },
}

module.exports = nextConfig
