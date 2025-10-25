'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Container,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Avatar,
  TextField,
} from '@mui/material';
import {
  Park as EcoIcon,
  Recycling as RecyclingIcon,
  LocalShipping as ShippingIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckIcon,
  Star as StarIcon,
  People as PeopleIcon,
  Business as BusinessIcon,
  Login as LoginIcon,
  PhoneAndroid as PhoneIcon,
  Psychology as BrainIcon,
  Park as EcoImpactIcon,
  Groups as GroupsIcon,
  AttachMoney as MoneyIcon,
  Logout as LogoutIcon,
  Dashboard as DashboardIcon,
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import Chatbot from '../Chatbot';

const PublicHome: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();

  const features = [
    {
      icon: <RecyclingIcon sx={{ fontSize: 40, color: '#4caf50' }} />,
      title: 'Gestión de Residuos',
      description: 'Sistema integral para la recolección, clasificación y procesamiento de residuos agroindustriales.',
    },
    {
      icon: <ShippingIcon sx={{ fontSize: 40, color: '#2196f3' }} />,
      title: 'Optimización de Rutas',
      description: 'Algoritmos avanzados para optimizar las rutas de recolección y distribución.',
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#ff9800' }} />,
      title: 'Análisis y Reportes',
      description: 'Dashboard completo con métricas, tendencias y reportes detallados.',
    },
    {
      icon: <EcoIcon sx={{ fontSize: 40, color: '#9c27b0' }} />,
      title: 'Sostenibilidad',
      description: 'Contribuye a un futuro más sostenible con prácticas eco-amigables.',
    },
  ];


  const stats = [
    { number: '500+', label: 'Empresas Atendidas', icon: <BusinessIcon /> },
    { number: '10,000+', label: 'Toneladas Procesadas', icon: <RecyclingIcon /> },
    { number: '95%', label: 'Satisfacción del Cliente', icon: <StarIcon /> },
    { number: '24/7', label: 'Soporte Técnico', icon: <PeopleIcon /> },
  ];

  const handleLogout = async () => {
    await logout();
  };

  const handleGoToDashboard = () => {
    window.location.href = '/dashboard';
  };


  return (
    <Box>
      {/* Header con botón de inicio de sesión */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(46, 125, 50, 0.1)',
          py: 2,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Image 
                src="/agrovi.png" 
                alt="Agrovicamp Logo" 
                width={40} 
                height={40}
                style={{ objectFit: 'contain' }}
              />
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                Agrovicamp
              </Typography>
            </Box>
            {isAuthenticated ? (
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Typography variant="body2" sx={{ color: '#2e7d32', fontWeight: 'bold' }}>
                  ¡Hola, {user?.name}!
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<DashboardIcon />}
                  sx={{
                    borderColor: '#2e7d32',
                    color: '#2e7d32',
                    '&:hover': { 
                      backgroundColor: '#2e7d32',
                      color: 'white',
                      borderColor: '#2e7d32'
                    },
                    px: 2,
                    py: 1,
                  }}
                  onClick={handleGoToDashboard}
                >
                  Dashboard
                </Button>
                <Button
                  variant="contained"
                  startIcon={<LogoutIcon />}
                  sx={{
                    backgroundColor: '#f44336',
                    '&:hover': { backgroundColor: '#d32f2f' },
                    px: 2,
                    py: 1,
                  }}
                  onClick={handleLogout}
                >
                  Cerrar Sesión
                </Button>
              </Box>
            ) : (
            <Button
              variant="contained"
              startIcon={<LoginIcon />}
              sx={{
                backgroundColor: '#2e7d32',
                '&:hover': { backgroundColor: '#1b5e20' },
                px: 3,
                py: 1,
              }}
                onClick={() => window.location.href = '/login'}
            >
              Iniciar Sesión
            </Button>
            )}
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <Paper
        sx={{
          background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.95) 0%, rgba(76, 175, 80, 0.9) 50%, rgba(102, 187, 106, 0.85) 100%)',
          color: 'white',
          py: 12,
          mb: 8,
          mt: 10, // Espacio para el header fijo
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 20px 60px rgba(46, 125, 50, 0.3)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)',
            pointerEvents: 'none',
          }
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography 
                  variant="h2" 
                  component="h1" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 'bold', 
                    mb: 3,
                    background: 'linear-gradient(45deg, #ffffff 0%, #e8f5e8 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                >
                🌱 Agrovicamp
              </Typography>
                <Typography 
                  variant="h4" 
                  gutterBottom 
                  sx={{ 
                    opacity: 0.95, 
                    mb: 2,
                    fontWeight: 600,
                    textShadow: '0 1px 2px rgba(0,0,0,0.1)'
                  }}
                >
                Gestión Inteligente de Residuos Agroindustriales
              </Typography>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    mb: 4, 
                    opacity: 0.9, 
                    fontWeight: 500,
                    color: '#e8f5e8'
                  }}
                >
                Transformando Residuos en Oportunidades
              </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    mb: 4, 
                    opacity: 0.95, 
                    fontSize: '1.2rem', 
                    lineHeight: 1.7,
                    textShadow: '0 1px 2px rgba(0,0,0,0.1)',
                    maxWidth: '90%'
                  }}
                >
                El ecosistema inteligente que conecta campesinos, recolectores y transformadores 
                para crear una red sostenible de economía circular impulsada por IA y blockchain.
              </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 400,
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    background: 'rgba(255,255,255,0.15)',
                    borderRadius: 4,
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '200px',
                      height: '200px',
                      background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
                      borderRadius: '50%',
                      animation: 'pulse 3s ease-in-out infinite',
                    },
                    '@keyframes pulse': {
                      '0%, 100%': {
                        transform: 'translate(-50%, -50%) scale(1)',
                        opacity: 0.5,
                      },
                      '50%': {
                        transform: 'translate(-50%, -50%) scale(1.1)',
                        opacity: 0.8,
                      },
                    }
                  }}
                >
                  <Box sx={{ 
                    width: '100%', 
                    height: '200px', 
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
                    borderRadius: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: `
                        linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%),
                        radial-gradient(circle at 20% 20%, rgba(76, 175, 80, 0.3) 0%, transparent 50%),
                        radial-gradient(circle at 80% 80%, rgba(46, 125, 50, 0.2) 0%, transparent 50%)
                      `,
                    }
                  }}>
                    {/* Simulación de dashboard con elementos gráficos */}
                    <Box sx={{ 
                      position: 'relative', 
                      zIndex: 1,
                      width: '90%',
                      height: '90%',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1
                    }}>
                      {/* Barra superior */}
                      <Box sx={{ 
                        height: '20px', 
                        background: 'linear-gradient(90deg, #4caf50 0%, #2e7d32 100%)',
                        borderRadius: '10px',
                        opacity: 0.8
                      }} />
                      
                      {/* Gráficos simulados */}
                      <Box sx={{ display: 'flex', gap: 1, flex: 1 }}>
                        {/* Gráfico de barras */}
                        <Box sx={{ 
                          flex: 1, 
                          display: 'flex', 
                          flexDirection: 'column', 
                          justifyContent: 'end',
                          gap: 0.5
                        }}>
                          {[0.6, 0.8, 0.4, 0.9, 0.7].map((height, i) => (
                            <Box 
                              key={i}
                              sx={{ 
                                height: `${height * 100}%`,
                                background: `linear-gradient(180deg, rgba(76, 175, 80, ${0.6 + i * 0.1}) 0%, rgba(46, 125, 50, ${0.4 + i * 0.1}) 100%)`,
                                borderRadius: '2px',
                                minHeight: '8px'
                              }} 
                            />
                          ))}
                        </Box>
                        
                        {/* Gráfico circular */}
                        <Box sx={{ 
                          width: '60px', 
                          height: '60px', 
                          borderRadius: '50%',
                          background: 'conic-gradient(from 0deg, #4caf50 0deg 216deg, rgba(255,255,255,0.2) 216deg 360deg)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          alignSelf: 'center'
                        }}>
                          <Typography variant="caption" sx={{ 
                            color: 'white', 
                            fontWeight: 'bold',
                            fontSize: '0.7rem'
                          }}>
                            60%
                </Typography>
                        </Box>
                        
                        {/* Líneas de tendencia */}
                        <Box sx={{ 
                          flex: 1, 
                          position: 'relative',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: '50%',
                            left: 0,
                            right: 0,
                            height: '2px',
                            background: 'linear-gradient(90deg, #4caf50 0%, #2e7d32 100%)',
                            transform: 'translateY(-50%)',
                            opacity: 0.7
                          },
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            top: '30%',
                            left: 0,
                            right: 0,
                            height: '1px',
                            background: 'linear-gradient(90deg, rgba(76, 175, 80, 0.5) 0%, rgba(46, 125, 50, 0.5) 100%)',
                            transform: 'translateY(-50%)',
                            opacity: 0.5
                          }
                        }} />
                      </Box>
                      
                      {/* Indicadores */}
                      <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        mt: 1
                      }}>
                        <Box sx={{ 
                          width: '8px', 
                          height: '8px', 
                          borderRadius: '50%',
                          background: '#4caf50',
                          opacity: 0.8
                        }} />
                        <Box sx={{ 
                          width: '8px', 
                          height: '8px', 
                          borderRadius: '50%',
                          background: '#2e7d32',
                          opacity: 0.6
                        }} />
                        <Box sx={{ 
                          width: '8px', 
                          height: '8px', 
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.3)',
                          opacity: 0.4
                        }} />
                      </Box>
                    </Box>
                  </Box>
                  
                  <Typography variant="h6" sx={{ opacity: 0.8, textAlign: 'center', px: 2, fontWeight: 600 }}>
                    Dashboard Inteligente
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.7, textAlign: 'center', px: 2, mt: 1 }}>
                    Análisis en tiempo real
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Paper>

      <Container maxWidth="lg">
        {/* 4 Pilares Importantes */}
        <Box sx={{ mb: 12 }}>
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography 
              variant="h4" 
              gutterBottom 
              sx={{ 
                fontWeight: 'bold', 
                mb: 2,
                background: 'linear-gradient(45deg, #2e7d32 0%, #4caf50 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
            4 Pilares Importantes
          </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto', lineHeight: 1.6 }}>
              Los fundamentos que hacen de Agrovicamp la solución más completa para la gestión de residuos agroindustriales
            </Typography>
          </Box>
          <Grid container spacing={5}>
            <Grid item xs={12} md={6}>
              <Card sx={{ 
                height: '100%', 
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                '&:hover': { 
                  transform: 'translateY(-8px)', 
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  background: 'rgba(255, 255, 255, 0.85)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <PhoneIcon sx={{ fontSize: 40, color: '#4caf50', mr: 2 }} />
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      Recolección Inteligente
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    App móvil que permite a campesinos registrar residuos con foto, GPS y peso. 
                    Rutas automáticas optimizadas con IA para maximizar la eficiencia.
                  </Typography>
                  {/* Imagen: App móvil + Maceta con plantas */}
                  <Box sx={{ 
                    height: 200, 
                    backgroundColor: '#e8f5e8', 
                    borderRadius: 2, 
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {/* Maceta con plantas */}
                    <Box sx={{
                      position: 'absolute',
                      left: 20,
                      bottom: 20,
                      width: 80,
                      height: 80,
                      backgroundColor: '#8d6e63',
                      borderRadius: '50% 50% 0 0',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'center',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: -10,
                        width: 100,
                        height: 20,
                        backgroundColor: '#5d4037',
                        borderRadius: '50%'
                      }
                    }}>
                      {/* Plantas */}
                      <Box sx={{
                        position: 'absolute',
                        bottom: 10,
                        width: 60,
                        height: 40,
                        background: 'linear-gradient(45deg, #4caf50 0%, #8bc34a 50%, #4caf50 100%)',
                        borderRadius: '50% 50% 0 0',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: -10,
                          left: 10,
                          width: 15,
                          height: 20,
                          backgroundColor: '#4caf50',
                          borderRadius: '50% 50% 0 0',
                          transform: 'rotate(-20deg)'
                        },
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          top: -8,
                          right: 10,
                          width: 12,
                          height: 18,
                          backgroundColor: '#8bc34a',
                          borderRadius: '50% 50% 0 0',
                          transform: 'rotate(20deg)'
                        }
                      }} />
                    </Box>
                    
                    {/* Smartphone */}
                    <Box sx={{
                      position: 'absolute',
                      right: 20,
                      top: 20,
                      width: 60,
                      height: 100,
                      backgroundColor: '#37474f',
                      borderRadius: 2,
                      border: '2px solid #263238',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      p: 1
                    }}>
                      {/* Pantalla del teléfono */}
                      <Box sx={{
                        width: '100%',
                        height: 70,
                        backgroundColor: '#4caf50',
                        borderRadius: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        p: 1
                      }}>
                        {/* Iconos de la app */}
                        <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
                          <Box sx={{ width: 8, height: 8, backgroundColor: 'white', borderRadius: '50%' }} />
                          <Box sx={{ width: 8, height: 8, backgroundColor: 'white', borderRadius: '50%' }} />
                          <Box sx={{ width: 8, height: 8, backgroundColor: 'white', borderRadius: '50%' }} />
                        </Box>
                        <Box sx={{ width: '80%', height: 2, backgroundColor: 'white', borderRadius: 1, mb: 0.5 }} />
                        <Box sx={{ width: '60%', height: 2, backgroundColor: 'white', borderRadius: 1 }} />
                      </Box>
                      {/* Botón home */}
                      <Box sx={{
                        width: 20,
                        height: 4,
                        backgroundColor: '#263238',
                        borderRadius: 2,
                        mt: 1
                      }} />
                    </Box>
                    
                    {/* Nube de datos */}
                    <Box sx={{
                      position: 'absolute',
                      top: 10,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 40,
                      height: 20,
                      backgroundColor: '#e3f2fd',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: -5,
                        left: 5,
                        width: 8,
                        height: 8,
                        backgroundColor: '#e3f2fd',
                        borderRadius: '50%'
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        top: -5,
                        right: 5,
                        width: 6,
                        height: 6,
                        backgroundColor: '#e3f2fd',
                        borderRadius: '50%'
                      }
                    }}>
                      <Typography variant="caption" sx={{ fontSize: '8px', color: '#1976d2' }}>
                        IA
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ 
                height: '100%', 
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                '&:hover': { 
                  transform: 'translateY(-8px)', 
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  background: 'rgba(255, 255, 255, 0.85)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <BrainIcon sx={{ fontSize: 40, color: '#2196f3', mr: 2 }} />
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      Centro de Control IA
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Dashboard en tiempo real que analiza patrones, predice picos de producción 
                    y optimiza toda la cadena de recolección.
                  </Typography>
                  {/* Imagen: Dashboard con gráficos y mapas */}
                  <Box sx={{ 
                    height: 200, 
                    backgroundColor: '#f8f9fa', 
                    borderRadius: 2, 
                    position: 'relative',
                    overflow: 'hidden',
                    p: 2
                  }}>
                    {/* Mapa del mundo */}
                    <Box sx={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      right: 10,
                      height: 60,
                      backgroundColor: '#e3f2fd',
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        width: 40,
                        height: 20,
                        backgroundColor: '#4caf50',
                        borderRadius: '50% 50% 0 0',
                        transform: 'rotate(-20deg)'
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        right: 20,
                        width: 30,
                        height: 15,
                        backgroundColor: '#ff9800',
                        borderRadius: '50% 50% 0 0',
                        transform: 'rotate(20deg)'
                      }
                    }}>
                      <Typography variant="caption" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
                        Mapa Global
                      </Typography>
                    </Box>

                    {/* Gráfico circular */}
                    <Box sx={{
                      position: 'absolute',
                      top: 80,
                      right: 10,
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: 'conic-gradient(#4caf50 0deg 120deg, #ff9800 120deg 200deg, #2196f3 200deg 360deg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        width: 30,
                        height: 30,
                        backgroundColor: '#f8f9fa',
                        borderRadius: '50%'
                      }
                    }}>
                      <Typography variant="caption" sx={{ fontSize: '8px', fontWeight: 'bold', zIndex: 1 }}>
                        75%
                      </Typography>
                    </Box>

                    {/* Gráfico de barras */}
                    <Box sx={{
                      position: 'absolute',
                      bottom: 10,
                      left: 10,
                      right: 70,
                      height: 40,
                      display: 'flex',
                      alignItems: 'end',
                      gap: 2
                    }}>
                      <Box sx={{ width: 8, height: '60%', backgroundColor: '#4caf50', borderRadius: '4px 4px 0 0' }} />
                      <Box sx={{ width: 8, height: '80%', backgroundColor: '#ff9800', borderRadius: '4px 4px 0 0' }} />
                      <Box sx={{ width: 8, height: '40%', backgroundColor: '#2196f3', borderRadius: '4px 4px 0 0' }} />
                      <Box sx={{ width: 8, height: '90%', backgroundColor: '#4caf50', borderRadius: '4px 4px 0 0' }} />
                      <Box sx={{ width: 8, height: '70%', backgroundColor: '#ff9800', borderRadius: '4px 4px 0 0' }} />
                      <Box sx={{ width: 8, height: '50%', backgroundColor: '#2196f3', borderRadius: '4px 4px 0 0' }} />
                    </Box>

                    {/* Indicadores de datos */}
                    <Box sx={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Box sx={{ width: 8, height: 8, backgroundColor: '#4caf50', borderRadius: '50%' }} />
                        <Typography variant="caption" sx={{ fontSize: '8px' }}>Activo</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Box sx={{ width: 8, height: 8, backgroundColor: '#ff9800', borderRadius: '50%' }} />
                        <Typography variant="caption" sx={{ fontSize: '8px' }}>Pendiente</Typography>
                      </Box>
                    </Box>

                    {/* Líneas de conexión */}
                    <Box sx={{
                      position: 'absolute',
                      top: 50,
                      left: '50%',
                      width: 2,
                      height: 30,
                      backgroundColor: '#2196f3',
                      opacity: 0.3,
                      transform: 'translateX(-50%)'
                    }} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ 
                height: '100%', 
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                '&:hover': { 
                  transform: 'translateY(-8px)', 
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  background: 'rgba(255, 255, 255, 0.85)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <RecyclingIcon sx={{ fontSize: 40, color: '#ff9800', mr: 2 }} />
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      Transformación Sostenible
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Procesamiento inteligente de residuos orgánicos en compost de alta calidad 
                    y biogás para energía renovable.
                  </Typography>
                  {/* Imagen: Proceso de transformación */}
                  <Box sx={{ 
                    height: 200, 
                    backgroundColor: '#fff3e0', 
                    borderRadius: 2, 
                    position: 'relative',
                    overflow: 'hidden',
                    p: 2
                  }}>
                    {/* Residuos orgánicos (entrada) */}
                    <Box sx={{
                      position: 'absolute',
                      left: 10,
                      top: 20,
                      width: 50,
                      height: 60,
                      backgroundColor: '#8d6e63',
                      borderRadius: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      p: 1
                    }}>
                      {/* Representación de residuos */}
                      <Box sx={{
                        width: 30,
                        height: 20,
                        backgroundColor: '#4caf50',
                        borderRadius: '50%',
                        mb: 1,
                        position: 'relative',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: -5,
                          left: 5,
                          width: 8,
                          height: 8,
                          backgroundColor: '#2e7d32',
                          borderRadius: '50%'
                        },
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          top: -3,
                          right: 5,
                          width: 6,
                          height: 6,
                          backgroundColor: '#66bb6a',
                          borderRadius: '50%'
                        }
                      }} />
                      <Typography variant="caption" sx={{ fontSize: '8px', color: 'white', textAlign: 'center' }}>
                        Residuos
                      </Typography>
                    </Box>

                    {/* Flecha de proceso */}
                    <Box sx={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: 40,
                      height: 4,
                      backgroundColor: '#ff9800',
                      borderRadius: 2,
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        right: -8,
                        top: -4,
                        width: 0,
                        height: 0,
                        borderLeft: '8px solid #ff9800',
                        borderTop: '6px solid transparent',
                        borderBottom: '6px solid transparent'
                      }
                    }} />

                    {/* Proceso de compostaje */}
                    <Box sx={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      width: 60,
                      height: 80,
                      backgroundColor: '#4caf50',
                      borderRadius: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      p: 1
                    }}>
                      {/* Compost */}
                      <Box sx={{
                        width: 40,
                        height: 30,
                        backgroundColor: '#2e7d32',
                        borderRadius: '50%',
                        mb: 1,
                        position: 'relative',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: -3,
                          left: 5,
                          width: 6,
                          height: 6,
                          backgroundColor: '#4caf50',
                          borderRadius: '50%'
                        },
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          bottom: -2,
                          right: 8,
                          width: 4,
                          height: 4,
                          backgroundColor: '#66bb6a',
                          borderRadius: '50%'
                        }
                      }} />
                      <Typography variant="caption" sx={{ fontSize: '8px', color: 'white', textAlign: 'center' }}>
                        Compost
                      </Typography>
                    </Box>

                    {/* Biogás */}
                    <Box sx={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      width: 50,
                      height: 40,
                      backgroundColor: '#2196f3',
                      borderRadius: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      p: 1
                    }}>
                      {/* Representación de gas */}
                      <Box sx={{
                        width: 30,
                        height: 20,
                        backgroundColor: '#e3f2fd',
                        borderRadius: '50%',
                        mb: 1,
                        position: 'relative',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: -2,
                          left: 8,
                          width: 4,
                          height: 4,
                          backgroundColor: '#bbdefb',
                          borderRadius: '50%'
                        },
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          top: -1,
                          right: 8,
                          width: 3,
                          height: 3,
                          backgroundColor: '#90caf9',
                          borderRadius: '50%'
                        }
                      }} />
                      <Typography variant="caption" sx={{ fontSize: '8px', color: 'white', textAlign: 'center' }}>
                        Biogás
                      </Typography>
                    </Box>

                    {/* Líneas de conexión */}
                    <Box sx={{
                      position: 'absolute',
                      left: 70,
                      top: 50,
                      width: 2,
                      height: 20,
                      backgroundColor: '#ff9800',
                      opacity: 0.5
                    }} />
                    <Box sx={{
                      position: 'absolute',
                      right: 70,
                      top: 50,
                      width: 2,
                      height: 20,
                      backgroundColor: '#ff9800',
                      opacity: 0.5
                    }} />

                    {/* Etiquetas de proceso */}
                    <Box sx={{
                      position: 'absolute',
                      top: 5,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      px: 1,
                      py: 0.5,
                      borderRadius: 1
                    }}>
                      <Typography variant="caption" sx={{ fontSize: '8px', fontWeight: 'bold' }}>
                        Transformación
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ 
                height: '100%', 
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                '&:hover': { 
                  transform: 'translateY(-8px)', 
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  background: 'rgba(255, 255, 255, 0.85)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <EcoIcon sx={{ fontSize: 40, color: '#9c27b0', mr: 2 }} />
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      Economía Circular
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Conectamos toda la cadena de valor desde la recolección hasta la distribución, 
                    creando un ecosistema sostenible y rentable.
                  </Typography>
                  {/* Imagen: Ciclo de economía circular */}
                  <Box sx={{ 
                    height: 200, 
                    backgroundColor: '#f3e5f5', 
                    borderRadius: 2, 
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {/* Círculo principal */}
                    <Box sx={{
                      width: 120,
                      height: 120,
                      borderRadius: '50%',
                      border: '3px solid #9c27b0',
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {/* Centro del círculo */}
                      <Box sx={{
                        width: 40,
                        height: 40,
                        backgroundColor: '#9c27b0',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Typography variant="caption" sx={{ color: 'white', fontSize: '8px', fontWeight: 'bold' }}>
                          IA
                        </Typography>
                      </Box>

                      {/* Punto 1: Recolección */}
                      <Box sx={{
                        position: 'absolute',
                        top: -10,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 30,
                        height: 30,
                        backgroundColor: '#4caf50',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid white'
                      }}>
                        <RecyclingIcon sx={{ fontSize: 16, color: 'white' }} />
                      </Box>

                      {/* Punto 2: Transporte */}
                      <Box sx={{
                        position: 'absolute',
                        right: -10,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 30,
                        height: 30,
                        backgroundColor: '#ff9800',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid white'
                      }}>
                        <ShippingIcon sx={{ fontSize: 16, color: 'white' }} />
                      </Box>

                      {/* Punto 3: Transformación */}
                      <Box sx={{
                        position: 'absolute',
                        bottom: -10,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 30,
                        height: 30,
                        backgroundColor: '#2196f3',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid white'
                      }}>
                        <EcoIcon sx={{ fontSize: 16, color: 'white' }} />
                      </Box>

                      {/* Punto 4: Distribución */}
                      <Box sx={{
                        position: 'absolute',
                        left: -10,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 30,
                        height: 30,
                        backgroundColor: '#e91e63',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid white'
                      }}>
                        <TrendingUpIcon sx={{ fontSize: 16, color: 'white' }} />
                      </Box>

                      {/* Flechas de conexión */}
                      <Box sx={{
                        position: 'absolute',
                        top: 20,
                        left: 20,
                        width: 2,
                        height: 20,
                        backgroundColor: '#9c27b0',
                        transform: 'rotate(45deg)',
                        opacity: 0.6
                      }} />
                      <Box sx={{
                        position: 'absolute',
                        top: 20,
                        right: 20,
                        width: 2,
                        height: 20,
                        backgroundColor: '#9c27b0',
                        transform: 'rotate(-45deg)',
                        opacity: 0.6
                      }} />
                      <Box sx={{
                        position: 'absolute',
                        bottom: 20,
                        left: 20,
                        width: 2,
                        height: 20,
                        backgroundColor: '#9c27b0',
                        transform: 'rotate(-45deg)',
                        opacity: 0.6
                      }} />
                      <Box sx={{
                        position: 'absolute',
                        bottom: 20,
                        right: 20,
                        width: 2,
                        height: 20,
                        backgroundColor: '#9c27b0',
                        transform: 'rotate(45deg)',
                        opacity: 0.6
                      }} />
                    </Box>

                    {/* Etiquetas de los procesos */}
                    <Box sx={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      px: 1,
                      py: 0.5,
                      borderRadius: 1
                    }}>
                      <Typography variant="caption" sx={{ fontSize: '8px', fontWeight: 'bold' }}>
                        Recolección
                      </Typography>
                    </Box>
                    <Box sx={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      px: 1,
                      py: 0.5,
                      borderRadius: 1
                    }}>
                      <Typography variant="caption" sx={{ fontSize: '8px', fontWeight: 'bold' }}>
                        Transporte
                      </Typography>
                    </Box>
                    <Box sx={{
                      position: 'absolute',
                      bottom: 10,
                      left: 10,
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      px: 1,
                      py: 0.5,
                      borderRadius: 1
                    }}>
                      <Typography variant="caption" sx={{ fontSize: '8px', fontWeight: 'bold' }}>
                        Transformación
                      </Typography>
                    </Box>
                    <Box sx={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      px: 1,
                      py: 0.5,
                      borderRadius: 1
                    }}>
                      <Typography variant="caption" sx={{ fontSize: '8px', fontWeight: 'bold' }}>
                        Distribución
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Estadísticas */}
        <Box sx={{ mb: 12, textAlign: 'center' }}>
        <Box sx={{ mb: 8 }}>
            <Typography 
              variant="h4" 
              gutterBottom 
              sx={{ 
                fontWeight: 'bold', 
                mb: 2,
                background: 'linear-gradient(45deg, #2e7d32 0%, #4caf50 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Nuestro Impacto
          </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto', lineHeight: 1.6 }}>
              Números que demuestran el éxito y la confianza de nuestros clientes
            </Typography>
          </Box>
          <Grid container spacing={4} justifyContent="center">
            {stats.map((stat, index) => (
              <Grid item xs={6} sm={3} key={index}>
                <Box sx={{ 
                  textAlign: 'center', 
                  p: 4,
                  background: 'rgba(255, 255, 255, 0.6)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.8)',
                    transform: 'translateY(-4px)',
                    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.15)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}>
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    mb: 2,
                    '& .MuiSvgIcon-root': {
                      fontSize: '2.5rem',
                      color: '#4caf50',
                      opacity: 0.8
                    }
                  }}>
                      {stat.icon}
                  </Box>
                  <Typography 
                    variant="h3" 
                    gutterBottom 
                    sx={{ 
                      fontWeight: 'bold', 
                      mb: 1,
                      background: 'linear-gradient(45deg, #2e7d32 0%, #4caf50 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                      {stat.number}
                    </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1rem', fontWeight: 500 }}>
                      {stat.label}
                    </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Características */}
        <Box sx={{ mb: 12 }}>
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography 
              variant="h4" 
              gutterBottom 
              sx={{ 
                fontWeight: 'bold', 
                mb: 2,
                background: 'linear-gradient(45deg, #2e7d32 0%, #4caf50 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
            ¿Por qué elegir Agrovicamp?
          </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto', lineHeight: 1.6 }}>
              Descubre las ventajas que nos convierten en la mejor opción para tu empresa
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card sx={{ 
                height: '100%', 
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                '&:hover': { 
                  transform: 'translateY(-8px)', 
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  background: 'rgba(255, 255, 255, 0.85)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      {feature.icon}
                      <Typography variant="h5" sx={{ ml: 2, fontWeight: 'bold' }}>
                        {feature.title}
                      </Typography>
                    </Box>
                    <Typography variant="body1" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Triple Impacto */}
        <Box sx={{ mb: 12 }}>
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
            <Box component="span" sx={{ color: '#2e7d32' }}>Triple</Box>
            <Box component="span" sx={{ 
              background: 'linear-gradient(45deg, #ffeb3b 0%, #4caf50 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              ml: 1
            }}>
              Impacto
            </Box>
          </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '700px', mx: 'auto', lineHeight: 1.6 }}>
            Transformando territorios a través de sostenibilidad, comunidad y crecimiento económico
          </Typography>
          </Box>
          
          <Grid container spacing={5}>
            {/* Impacto Ambiental */}
            <Grid item xs={12} md={4}>
              <Card sx={{ 
                height: '100%', 
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                '&:hover': { 
                  transform: 'translateY(-8px)', 
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  background: 'rgba(255, 255, 255, 0.85)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{
                      width: 50,
                      height: 50,
                      backgroundColor: '#4caf50',
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2
                    }}>
                      <EcoImpactIcon sx={{ fontSize: 24, color: 'white' }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      Impacto Ambiental
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Reducción masiva de desperdicio y emisiones de CO₂
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        Residuos procesados:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        2,000+ toneladas
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        CO₂ evitado:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        500 toneladas
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        Circularidad:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        85% de eficiencia
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Impacto Social */}
            <Grid item xs={12} md={4}>
              <Card sx={{ 
                height: '100%', 
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                '&:hover': { 
                  transform: 'translateY(-8px)', 
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  background: 'rgba(255, 255, 255, 0.85)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{
                      width: 50,
                      height: 50,
                      backgroundColor: '#00bcd4',
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2
                    }}>
                      <GroupsIcon sx={{ fontSize: 24, color: 'white' }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      Impacto Social
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Empoderamiento de comunidades rurales
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        Familias beneficiadas:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        más de 500
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        Empleos verdes:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        150+
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        Capacitaciones:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        1,200 horas
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Impacto Económico */}
            <Grid item xs={12} md={4}>
              <Card sx={{ 
                height: '100%', 
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                '&:hover': { 
                  transform: 'translateY(-8px)', 
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  background: 'rgba(255, 255, 255, 0.85)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{
                      width: 50,
                      height: 50,
                      background: 'linear-gradient(45deg, #ffeb3b 0%, #4caf50 100%)',
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2
                    }}>
                      <MoneyIcon sx={{ fontSize: 24, color: 'white' }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      Impacto Económico
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Optimización de recursos y nuevas oportunidades
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        Ahorro en transporte:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        40%
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        Ingresos generados:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        Más de 2 millones de dólares
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        ROI promedio:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        250%
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Footer */}
        <Box
          component="footer"
          sx={{
            width: '100vw',
            marginLeft: 'calc(-50vw + 50%)',
            background: 'linear-gradient(135deg, #1a4d1a 0%, #2e7d32 50%, #1b5e20 100%)',
            color: 'white',
            py: 8,
            mt: 8,
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `
                radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 40% 60%, rgba(76, 175, 80, 0.1) 0%, transparent 50%)
              `,
              pointerEvents: 'none',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.05) 50%, transparent 70%)',
              pointerEvents: 'none',
            }
          }}
        >
          <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
            {/* Sección principal del footer */}
            <Grid container spacing={6} sx={{ mb: 6 }}>
              {/* Información de la empresa */}
              <Grid item xs={12} md={4}>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Image 
                      src="/agrovi.png" 
                      alt="Agrovicamp Logo" 
                      width={40} 
                      height={40}
                      style={{ marginRight: '12px' }}
                    />
                    <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: '1.8rem' }}>
                      Agrovicamp
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6, opacity: 0.9, fontSize: '1rem' }}>
                    Transformando residuos agroindustriales en oportunidades sostenibles. 
                    Conectamos campesinos, recolectores y transformadores para crear una 
                    economía circular inteligente.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                    <Box sx={{ 
                      p: 2, 
                      backgroundColor: 'rgba(255, 255, 255, 0.1)', 
                      borderRadius: 2,
                      textAlign: 'center',
                      flex: 1
                    }}>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4caf50' }}>
                        500+
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        Toneladas Procesadas
                      </Typography>
                    </Box>
                    <Box sx={{ 
                      p: 2, 
                      backgroundColor: 'rgba(255, 255, 255, 0.1)', 
                      borderRadius: 2,
                      textAlign: 'center',
                      flex: 1
                    }}>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4caf50' }}>
                        80%
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        Reducción Desperdicio
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>

              {/* Enlaces de producto */}
              <Grid item xs={12} sm={6} md={2}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 2, fontSize: '1.1rem' }}>
                  Producto
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {[
                    'Dashboard Inteligente',
                    'Registro de Residuos',
                    'Transformación Eficiente',
                    'Optimización de Rutas',
                    'Análisis Predictivo',
                    'Trazabilidad Blockchain'
                  ].map((item, index) => (
                    <Typography 
                      key={index}
                      variant="body2" 
                      sx={{ 
                        cursor: 'pointer', 
                        opacity: 0.8,
                        fontSize: '1rem',
                        '&:hover': { 
                          opacity: 1, 
                          color: '#4caf50',
                          transform: 'translateX(4px)',
                          transition: 'all 0.2s ease'
                        } 
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>
              </Grid>

              {/* Enlaces de empresa */}
              <Grid item xs={12} sm={6} md={2}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 2, fontSize: '1.1rem' }}>
                  Empresa
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {[
                    'Acerca de Nosotros',
                    'Nuestro Equipo',
                    'Carreras',
                    'Prensa',
                    'Sostenibilidad',
                    'Impacto Social'
                  ].map((item, index) => (
                    <Typography 
                      key={index}
                      variant="body2" 
                      sx={{ 
                        cursor: 'pointer', 
                        opacity: 0.8,
                        fontSize: '1rem',
                        '&:hover': { 
                          opacity: 1, 
                          color: '#4caf50',
                          transform: 'translateX(4px)',
                          transition: 'all 0.2s ease'
                        } 
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>
              </Grid>

              {/* Enlaces de soporte */}
              <Grid item xs={12} sm={6} md={2}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 2, fontSize: '1.1rem' }}>
                  Soporte
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {[
                    'Centro de Ayuda',
                    'Documentación',
                    'API',
                    'Estado del Sistema',
                    'Tutoriales',
                    'Comunidad'
                  ].map((item, index) => (
                    <Typography 
                      key={index}
                      variant="body2" 
                      sx={{ 
                        cursor: 'pointer', 
                        opacity: 0.8,
                        fontSize: '1rem',
                        '&:hover': { 
                          opacity: 1, 
                          color: '#4caf50',
                          transform: 'translateX(4px)',
                          transition: 'all 0.2s ease'
                        } 
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>
              </Grid>

              {/* Contacto */}
              <Grid item xs={12} sm={6} md={2}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 2, fontSize: '1.1rem' }}>
                  Contacto
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                      📧 Email
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.9rem', opacity: 0.9 }}>
                      info@agrovicamp.com
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                      📞 Teléfono
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.9rem', opacity: 0.9 }}>
                      +57 (1) 234-5678
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                      💬 WhatsApp
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.9rem', opacity: 0.9 }}>
                      +57 300 123-4567
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                      🏢 Oficina
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.9rem', opacity: 0.9 }}>
                      Bogotá, Colombia
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>


            {/* Copyright y legal */}
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 2
            }}>
              <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '0.9rem' }}>
                    © 2025 Agrovicamp. Todos los derechos reservados.
                  </Typography>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                {['Términos de Servicio', 'Política de Privacidad', 'Cookies', 'Compliance'].map((item, index) => (
                  <Typography 
                    key={index}
                    variant="body2" 
                    sx={{ 
                      cursor: 'pointer', 
                      opacity: 0.8,
                      fontSize: '0.9rem',
                      '&:hover': { 
                        opacity: 1, 
                        color: '#4caf50'
                      } 
                    }}
                  >
                    {item}
                    </Typography>
                ))}
                  </Box>
            </Box>
          </Container>
        </Box>
      </Container>

      {/* Chatbot */}
      <Chatbot />
    </Box>
  );
};

export default PublicHome;
