'use client'

import React, { useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Snackbar,
  Alert,
  CircularProgress,
  IconButton,
} from '@mui/material';
import {
  Recycling as RecyclingIcon,
  Transform as TransformIcon,
  LocalShipping as ShippingIcon,
  TrendingUp as TrendingUpIcon,
  Route as RouteIcon,
  Spa as SpaIcon,
  Park as EcoIcon,
  Add as AddIcon,
  Refresh as RefreshIcon,
  Save as SaveIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import { useDashboardData } from '@/hooks/useDashboardData';
import { useDashboardOperations } from '@/hooks/useDashboardOperations';
import { DashboardTestPanel } from '@/components/DashboardTestPanel';

// Datos de ejemplo para gráficos (se usarán como fallback)
const defaultWasteTrendData = [
  { name: 'Ene', residuos: 1200, procesados: 1100 },
  { name: 'Feb', residuos: 1300, procesados: 1250 },
  { name: 'Mar', residuos: 1400, procesados: 1320 },
  { name: 'Abr', residuos: 1350, procesados: 1280 },
  { name: 'May', residuos: 1500, procesados: 1420 },
  { name: 'Jun', residuos: 1250, procesados: 1180 },
];

const defaultWasteTypeData = [
  { name: 'Orgánico', value: 45, color: '#4caf50' },
  { name: 'Inorgánico', value: 30, color: '#2196f3' },
  { name: 'Peligroso', value: 15, color: '#f44336' },
  { name: 'Reciclable', value: 10, color: '#ff9800' },
];

const defaultRouteEfficiencyData = [
  { name: 'Ruta 1', eficiencia: 95, tiempo: 120 },
  { name: 'Ruta 2', eficiencia: 88, tiempo: 135 },
  { name: 'Ruta 3', eficiencia: 92, tiempo: 110 },
  { name: 'Ruta 4', eficiencia: 90, tiempo: 125 },
  { name: 'Ruta 5', eficiencia: 87, tiempo: 140 },
];

const MetricCard: React.FC<{
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  subtitle?: string;
  trend?: number;
  showActions?: boolean;
}> = ({ title, value, icon, color, subtitle, trend, showActions = false }) => (
  <Card sx={{ height: '100%' }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box
          sx={{
            backgroundColor: color,
            borderRadius: 2,
            p: 1,
            mr: 2,
            color: 'white',
          }}
        >
          {icon}
        </Box>
        <Box sx={{ flexGrow: 1 }}>
          <Typography color="textSecondary" gutterBottom variant="body2">
            {title}
          </Typography>
          <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
            {value}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="textSecondary">
              {subtitle}
            </Typography>
          )}
          {trend && (
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
              <TrendingUpIcon
                sx={{
                  fontSize: 16,
                  color: trend > 0 ? 'success.main' : 'error.main',
                  mr: 0.5,
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  color: trend > 0 ? 'success.main' : 'error.main',
                  fontWeight: 'bold',
                }}
              >
                {trend > 0 ? '+' : ''}{trend}%
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
      
      {/* Botones de acción */}
      {showActions && (
        <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
          <Button
            variant="outlined"
            size="small"
          >
            Editar
          </Button>
          <Button
            variant="outlined"
            size="small"
          >
            Configurar
          </Button>
        </Box>
      )}
    </CardContent>
  </Card>
);

const Dashboard: React.FC = () => {
  // Hooks para datos y operaciones
  const { 
    metrics, 
    wasteRegistrations, 
    transformationProcesses, 
    distributionRoutes, 
    isLoading, 
    error, 
    refreshData 
  } = useDashboardData();
  
  const { 
    isLoading: isSaving, 
    error: saveError, 
    saveWasteRegistration,
    updateRouteStatus,
    updateTransformationStatus,
    updateWasteRegistrationStatus
  } = useDashboardOperations();

  // Estados para diálogos y formularios
  const [openDialog, setOpenDialog] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'warning' | 'info' });
  const [editingItem, setEditingItem] = useState<any>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Función para mostrar notificaciones
  const showSnackbar = (message: string, severity: 'success' | 'error' | 'warning' | 'info' = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  // Función para manejar actualizaciones de estado
  const handleStatusUpdate = async (type: 'route' | 'transformation' | 'waste', id: string, newStatus: string) => {
    try {
      let result;
      switch (type) {
        case 'route':
          result = await updateRouteStatus(id, newStatus);
          break;
        case 'transformation':
          result = await updateTransformationStatus(id, newStatus);
          break;
        case 'waste':
          result = await updateWasteRegistrationStatus(id, newStatus);
          break;
      }

      if (result.success) {
        showSnackbar('Estado actualizado correctamente');
        refreshData();
      } else {
        showSnackbar(result.error || 'Error al actualizar estado', 'error');
      }
    } catch (error) {
      showSnackbar('Error al actualizar estado', 'error');
    }
  };

  // Generar datos de gráficos basados en los datos reales
  const wasteTrendData = defaultWasteTrendData; // Por ahora usar datos de ejemplo
  
  // Obtener colores de los tipos de residuos desde los datos reales
  const getWasteTypeColor = (typeName: string) => {
    const wasteType = wasteRegistrations.find((w: any) => w.waste_types?.name === typeName);
    return (wasteType as any)?.waste_types?.color || '#4caf50';
  };

  const wasteTypeData = Object.keys(metrics.wasteByType).length > 0 
    ? Object.entries(metrics.wasteByType).map(([type, value]) => ({
        name: type,
        value,
        color: getWasteTypeColor(type)
      }))
    : defaultWasteTypeData;
  
  const routeEfficiencyData = metrics.topPerformingRoutes.length > 0
    ? metrics.topPerformingRoutes.map(route => ({
        name: route.name,
        eficiencia: route.efficiency,
        tiempo: Math.random() * 100 + 100 // Tiempo estimado
      }))
    : defaultRouteEfficiencyData;

  return (
    <Box>
      {/* Header con botón de actualización */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Dashboard - Residuos Agroindustriales
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {isLoading && <CircularProgress size={24} />}
          <IconButton onClick={refreshData} disabled={isLoading} color="primary">
            <RefreshIcon />
          </IconButton>
        </Box>
      </Box>
      
      {/* Mensaje de bienvenida */}
      <Box sx={{ mb: 4, p: 2, backgroundColor: '#e8f5e8', borderRadius: 2 }}>
        <Typography variant="h6" color="primary" gutterBottom>
          🌱 Bienvenido a Agrovicamp
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Sistema integral para la gestión de residuos agroindustriales. 
          Visualiza las métricas y datos del sistema en tiempo real.
        </Typography>
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            Error al cargar datos: {error}
          </Alert>
        )}
      </Box>

      {/* Métricas principales */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Residuos Recolectados"
            value={`${metrics.totalWasteCollected.toFixed(1)} kg`}
            icon={<RecyclingIcon />}
            color="#4caf50"
            subtitle="Este mes"
            trend={12}
            showActions={true}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Residuos Procesados"
            value={`${metrics.totalWasteProcessed.toFixed(1)} kg`}
            icon={<TransformIcon />}
            color="#2196f3"
            subtitle={`Eficiencia ${metrics.efficiencyRate.toFixed(1)}%`}
            trend={8}
            showActions={true}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Productos Sostenibles"
            value={`${metrics.totalProductsProduced.toFixed(1)} kg`}
            icon={<SpaIcon />}
            color="#8bc34a"
            subtitle="Producidos"
            trend={15}
            showActions={true}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="CO₂ Ahorrado"
            value={`${metrics.co2Saved.toFixed(0)} kg`}
            icon={<EcoIcon />}
            color="#ff9800"
            subtitle="Impacto ambiental"
            trend={22}
            showActions={true}
          />
        </Grid>
      </Grid>

      {/* Métricas financieras */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Ingresos"
            value={formatCurrency(metrics.revenue)}
            icon={<TrendingUpIcon />}
            color="#4caf50"
            subtitle="Este mes"
            trend={18}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Ahorros en Costos"
            value={formatCurrency(metrics.costSavings)}
            icon={<TrendingUpIcon />}
            color="#2196f3"
            subtitle="Optimización"
            trend={25}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Rutas Activas"
            value={metrics.activeRoutes}
            icon={<RouteIcon />}
            color="#9c27b0"
            subtitle={`${metrics.completedRoutes} completadas`}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Tiempo Promedio"
            value={`${metrics.averageRouteTime.toFixed(0)} min`}
            icon={<ShippingIcon />}
            color="#ff5722"
            subtitle="Por ruta"
            trend={-5}
          />
        </Grid>
      </Grid>

      {/* Gráficos */}
      <Grid container spacing={3}>
        {/* Tendencia de residuos */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Tendencia de Residuos (Últimos 6 meses)
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={wasteTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="residuos"
                    stroke="#4caf50"
                    strokeWidth={3}
                    name="Recolectados"
                  />
                  <Line
                    type="monotone"
                    dataKey="procesados"
                    stroke="#2196f3"
                    strokeWidth={3}
                    name="Procesados"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Distribución por tipo de residuo */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Distribución por Tipo
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={wasteTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={false}
                      outerRadius={80}
                      innerRadius={20}
                      fill="#8884d8"
                      dataKey="value"
                      paddingAngle={2}
                    >
                      {wasteTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name) => [`${value} kg`, name]}
                      labelFormatter={(label) => `Tipo: ${label}`}
                    />
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Leyenda personalizada */}
                <Box sx={{ mt: 2, width: '100%' }}>
                  {wasteTypeData.map((entry, index) => {
                    const percentage = ((entry.value / wasteTypeData.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(1);
                    return (
                      <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            backgroundColor: entry.color,
                            borderRadius: '50%',
                            mr: 1
                          }}
                        />
                        <Typography variant="body2" sx={{ flexGrow: 1 }}>
                          {entry.name}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 'bold', ml: 1 }}>
                          {percentage}%
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Eficiencia de rutas */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Eficiencia de Rutas de Recolección
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={routeEfficiencyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Bar
                    yAxisId="left"
                    dataKey="eficiencia"
                    fill="#4caf50"
                    name="Eficiencia (%)"
                  />
                  <Bar
                    yAxisId="right"
                    dataKey="tiempo"
                    fill="#2196f3"
                    name="Tiempo (min)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Estado de las rutas */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">
                  Estado Actual de las Rutas
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={() => setOpenDialog('route')}
                >
                  Nueva Ruta
                </Button>
              </Box>
              <Grid container spacing={2}>
                {distributionRoutes.length > 0 ? (
                  distributionRoutes.slice(0, 4).map((route: any, index) => {
                    const getStatusColor = (status: string) => {
                      switch (status) {
                        case 'completed': return 'success';
                        case 'active': return 'warning';
                        case 'inactive': return 'info';
                        case 'cancelled': return 'error';
                        default: return 'default';
                      }
                    };

                    const getStatusLabel = (status: string) => {
                      switch (status) {
                        case 'completed': return 'Completada';
                        case 'active': return 'Activa';
                        case 'inactive': return 'Inactiva';
                        case 'cancelled': return 'Cancelada';
                        default: return status;
                      }
                    };

                    const status = route.status as string;
                    const progress = status === 'completed' ? 100 : 
                                   status === 'active' ? 75 : 
                                   status === 'inactive' ? 25 : 0;

                    return (
                      <Grid item xs={12} sm={6} md={3} key={route.id}>
                        <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                          <Typography variant="subtitle1" gutterBottom>
                            {route.name}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Chip
                              label={getStatusLabel(route.status)}
                              color={getStatusColor(route.status) as any}
                              size="small"
                            />
                          </Box>
                          <Typography variant="body2" color="textSecondary">
                            Progreso: {progress}%
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={progress}
                            sx={{ mt: 1 }}
                          />
                          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => setEditingItem(route)}
                            >
                              <EditIcon fontSize="small" />
                            </Button>
                            {status === 'inactive' && (
                              <Button
                                size="small"
                                variant="contained"
                                color="primary"
                                onClick={() => handleStatusUpdate('route', route.id, 'active')}
                              >
                                Activar
                              </Button>
                            )}
                            {status === 'active' && (
                              <Button
                                size="small"
                                variant="contained"
                                color="success"
                                onClick={() => handleStatusUpdate('route', route.id, 'completed')}
                              >
                                Completar
                              </Button>
                            )}
                          </Box>
                        </Box>
                      </Grid>
                    );
                  })
                ) : (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="textSecondary" sx={{ textAlign: 'center', py: 4 }}>
                      No hay rutas registradas
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Panel de Administración */}
      <Grid container spacing={3} sx={{ mt: 4 }}>
        <Grid item xs={12}>
          <Card sx={{ border: '2px solid', borderColor: 'warning.main' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="warning.main">
                🔧 Panel de Administración
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Funcionalidades avanzadas del sistema
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ p: 2, backgroundColor: '#fff3e0', borderRadius: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Gestión de Usuarios
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Administrar permisos y roles
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ p: 2, backgroundColor: '#e3f2fd', borderRadius: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Configuración del Sistema
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Ajustes avanzados
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ p: 2, backgroundColor: '#f3e5f5', borderRadius: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Reportes Avanzados
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Análisis detallados
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ p: 2, backgroundColor: '#e8f5e8', borderRadius: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Auditoría
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Logs y seguimiento
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Actividades del Sistema */}
      <Grid container spacing={3} sx={{ mt: 4 }}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                📈 Actividades del Sistema
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Actividad general del sistema en tiempo real
              </Typography>
              <List>
                <ListItem>
                  <ListItemText
                    primary="Procesamiento de residuos en curso"
                    secondary="En tiempo real"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Rutas de recolección activas"
                    secondary={`${metrics.activeRoutes} rutas en operación`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Reportes generados hoy"
                    secondary={`${wasteRegistrations.length} registros procesados`}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Panel de Pruebas (solo en desarrollo) */}
      {process.env.NODE_ENV === 'development' && (
        <DashboardTestPanel onRefresh={refreshData} />
      )}

      {/* Snackbar para notificaciones */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Diálogo para editar rutas */}
      <Dialog 
        open={openDialog === 'route'} 
        onClose={() => setOpenDialog(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {editingItem ? 'Editar Ruta' : 'Nueva Ruta'}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
            Funcionalidad de edición de rutas en desarrollo
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(null)}>
            Cancelar
          </Button>
          <Button variant="contained" disabled>
            Guardar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
