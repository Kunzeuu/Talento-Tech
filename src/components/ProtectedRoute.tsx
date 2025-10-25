'use client'

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useAuth } from '../hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requireAdmin = false 
}) => {
  const { user, loading, isAdmin } = useAuth();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // Usuario no autenticado, redirigir al login
        router.push('/login');
      } else if (requireAdmin && !isAdmin()) {
        // Usuario no es admin pero se requiere admin
        router.push('/dashboard');
      } else {
        // Usuario autenticado y con permisos correctos
        setIsChecking(false);
      }
    }
  }, [user, loading, requireAdmin, isAdmin, router]);

  if (loading || isChecking) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          gap: 2,
        }}
      >
        <CircularProgress size={60} />
        <Typography variant="h6" color="text.secondary">
          Verificando autenticación...
        </Typography>
      </Box>
    );
  }

  if (!user) {
    return null; // Se redirigirá al login
  }

  if (requireAdmin && !isAdmin()) {
    return null; // Se redirigirá al dashboard
  }

  return <>{children}</>;
};

export default ProtectedRoute;
