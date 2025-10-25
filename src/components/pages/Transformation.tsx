'use client'

import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Chip,
  LinearProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  Snackbar,
  Tabs,
  Tab,
  Badge,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Stop as StopIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  TrendingUp as TrendingUpIcon,
  Park as EcoIcon,
  LocalFireDepartment as FireIcon,
  Recycling as RecyclingIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TransformationProcess, TransformationProcessForm, WasteRegistration } from '@/types';

// Datos de ejemplo
const sampleWasteRegistrations: WasteRegistration[] = [
  {
    id: '1',
    wasteTypeId: '1',
    quantity: 500,
    unit: 'kg',
    source: 'Restaurante El Buen Sabor',
    location: { lat: 4.6097, lng: -74.0817, address: 'Calle 123 #45-67', zone: 'Centro' },
    collectedBy: 'Juan Pérez',
    collectedAt: new Date('2024-01-15'),
    status: 'recolectado',
    quality: 'buena',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    wasteTypeId: '2',
    quantity: 200,
    unit: 'kg',
    source: 'Mercado Central',
    location: { lat: 4.6097, lng: -74.0817, address: 'Carrera 7 #32-10', zone: 'Centro' },
    collectedBy: 'María García',
    collectedAt: new Date('2024-01-14'),
    status: 'recolectado',
    quality: 'excelente',
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
  },
];

const sampleProcesses: TransformationProcess[] = [
  {
    id: '1',
    wasteRegistrationId: '1',
    processType: 'compostaje',
    inputQuantity: 500,
    outputQuantity: 350,
    efficiency: 70,
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-01-22'),
    status: 'completado',
    temperature: 65,
    ph: 6.8,
    moisture: 60,
    operator: 'Carlos López',
    equipment: 'Compostera Industrial #1',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-22'),
  },
  {
    id: '2',
    wasteRegistrationId: '2',
    processType: 'reciclaje',
    inputQuantity: 200,
    outputQuantity: 180,
    efficiency: 90,
    startDate: new Date('2024-01-16'),
    status: 'en_proceso',
    operator: 'Ana Martínez',
    equipment: 'Trituradora #2',
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-16'),
  },
];

const processTypes = [
  { value: 'compostaje', label: 'Compostaje', icon: '🌱', color: '#4caf50' },
  { value: 'biogas', label: 'Biogás', icon: '⛽', color: '#ff9800' },
  { value: 'reciclaje', label: 'Reciclaje', icon: '♻️', color: '#2196f3' },
  { value: 'incineracion', label: 'Incineración', icon: '🔥', color: '#f44336' },
  { value: 'otro', label: 'Otro', icon: '⚙️', color: '#9c27b0' },
];

const equipment = [
  { id: '1', name: 'Compostera Industrial #1', type: 'compostera', status: 'operativo' },
  { id: '2', name: 'Trituradora #2', type: 'trituradora', status: 'operativo' },
  { id: '3', name: 'Biodigestor #3', type: 'biodigestor', status: 'mantenimiento' },
  { id: '4', name: 'Separador #4', type: 'separador', status: 'operativo' },
];

const schema = yup.object({
  wasteRegistrationId: yup.string().required('Seleccione un residuo'),
  processType: yup.string().required('Seleccione el tipo de proceso'),
  inputQuantity: yup.number().positive().required('La cantidad de entrada es obligatoria'),
  temperature: yup.number().min(0).max(100),
  ph: yup.number().min(0).max(14),
  moisture: yup.number().min(0).max(100),
  operator: yup.string().required('El operador es obligatorio'),
  equipment: yup.string().required('El equipo es obligatorio'),
  notes: yup.string(),
});

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`transformation-tabpanel-${index}`}
      aria-labelledby={`transformation-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const Transformation: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [open, setOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<TransformationProcessForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      inputQuantity: 0,
      temperature: 0,
      ph: 7,
      moisture: 0,
    },
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const onSubmit = async (data: TransformationProcessForm) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSnackbar({
        open: true,
        message: 'Proceso de transformación iniciado exitosamente',
        severity: 'success',
      });
      reset();
      setOpen(false);
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Error al iniciar el proceso',
        severity: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'iniciado': return 'info';
      case 'en_proceso': return 'warning';
      case 'completado': return 'success';
      case 'fallido': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'iniciado': return <PlayIcon />;
      case 'en_proceso': return <PauseIcon />;
      case 'completado': return <CheckIcon />;
      case 'fallido': return <WarningIcon />;
      default: return <PlayIcon />;
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Transformación de Residuos
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
          size="large"
        >
          Nuevo Proceso
        </Button>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Procesos Activos" />
          <Tab label="Historial" />
          <Tab label="Equipos" />
          <Tab label="Métricas" />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {sampleProcesses.map((process) => {
            const wasteReg = sampleWasteRegistrations.find(w => w.id === process.wasteRegistrationId);
            const processType = processTypes.find(p => p.value === process.processType);
            
            return (
              <Grid item xs={12} md={6} key={process.id}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span style={{ fontSize: '24px' }}>{processType?.icon}</span>
                        <Typography variant="h6">
                          {processType?.label}
                        </Typography>
                      </Box>
                      <Chip
                        icon={getStatusIcon(process.status)}
                        label={process.status.replace('_', ' ').toUpperCase()}
                        color={getStatusColor(process.status) as any}
                        size="small"
                      />
                    </Box>

                    <Grid container spacing={2} sx={{ mb: 2 }}>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="textSecondary">
                          Entrada
                        </Typography>
                        <Typography variant="h6">
                          {process.inputQuantity} kg
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="textSecondary">
                          Salida
                        </Typography>
                        <Typography variant="h6">
                          {process.outputQuantity || 0} kg
                        </Typography>
                      </Grid>
                    </Grid>

                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="textSecondary">
                          Eficiencia
                        </Typography>
                        <Typography variant="body2">
                          {process.efficiency}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={process.efficiency}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>

                    <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                      Origen: {wasteReg?.source}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                      Operador: {process.operator}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                      Equipo: {process.equipment}
                    </Typography>

                    {process.temperature && (
                      <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
                        <Chip
                          icon={<FireIcon />}
                          label={`${process.temperature}°C`}
                          size="small"
                          color="warning"
                        />
                        {process.ph && (
                          <Chip
                            label={`pH ${process.ph}`}
                            size="small"
                            color="info"
                          />
                        )}
                        {process.moisture && (
                          <Chip
                            label={`${process.moisture}% humedad`}
                            size="small"
                            color="primary"
                          />
                        )}
                      </Box>
                    )}

                    <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                      <Button
                        size="small"
                        startIcon={<ViewIcon />}
                        variant="outlined"
                      >
                        Ver Detalles
                      </Button>
                      <Button
                        size="small"
                        startIcon={<EditIcon />}
                        variant="outlined"
                      >
                        Editar
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Historial de Procesos
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Tipo</TableCell>
                    <TableCell>Entrada (kg)</TableCell>
                    <TableCell>Salida (kg)</TableCell>
                    <TableCell>Eficiencia</TableCell>
                    <TableCell>Operador</TableCell>
                    <TableCell>Fecha Inicio</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell>Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sampleProcesses.map((process) => {
                    const processType = processTypes.find(p => p.value === process.processType);
                    return (
                      <TableRow key={process.id}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <span>{processType?.icon}</span>
                            {processType?.label}
                          </Box>
                        </TableCell>
                        <TableCell>{process.inputQuantity}</TableCell>
                        <TableCell>{process.outputQuantity || 0}</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2">
                              {process.efficiency}%
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={process.efficiency}
                              sx={{ width: 50, height: 4 }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell>{process.operator}</TableCell>
                        <TableCell>
                          {process.startDate.toLocaleDateString('es-CO')}
                        </TableCell>
                        <TableCell>
                          <Chip
                            icon={getStatusIcon(process.status)}
                            label={process.status.replace('_', ' ')}
                            color={getStatusColor(process.status) as any}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <IconButton size="small">
                            <ViewIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Grid container spacing={3}>
          {equipment.map((eq) => (
            <Grid item xs={12} sm={6} md={4} key={eq.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">
                      {eq.name}
                    </Typography>
                    <Chip
                      label={eq.status}
                      color={eq.status === 'operativo' ? 'success' : 'warning'}
                      size="small"
                    />
                  </Box>
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    Tipo: {eq.type}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button size="small" variant="outlined">
                      Ver Detalles
                    </Button>
                    <Button size="small" variant="outlined">
                      Mantenimiento
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Eficiencia por Tipo de Proceso
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {processTypes.map((type) => (
                    <Box key={type.value}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <span>{type.icon}</span>
                          <Typography variant="body2">{type.label}</Typography>
                        </Box>
                        <Typography variant="body2">85%</Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={85}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Producción Mensual
                </Typography>
                <Typography variant="h4" color="primary" sx={{ mb: 1 }}>
                  1,250 kg
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  +15% vs mes anterior
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" color="success.main">
                      350 kg
                    </Typography>
                    <Typography variant="caption">Compost</Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" color="info.main">
                      180 kg
                    </Typography>
                    <Typography variant="caption">Reciclado</Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" color="warning.main">
                      120 m³
                    </Typography>
                    <Typography variant="caption">Biogás</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Dialog para nuevo proceso */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Typography variant="h6">Nuevo Proceso de Transformación</Typography>
        </DialogTitle>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Controller
                  name="wasteRegistrationId"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth error={!!errors.wasteRegistrationId}>
                      <InputLabel>Residuo a Procesar</InputLabel>
                      <Select {...field} label="Residuo a Procesar">
                        {sampleWasteRegistrations.map((waste) => (
                          <MenuItem key={waste.id} value={waste.id}>
                            <Box>
                              <Typography variant="body1">
                                {waste.source} - {waste.quantity} {waste.unit}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                {waste.location.address}
                              </Typography>
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="processType"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth error={!!errors.processType}>
                      <InputLabel>Tipo de Proceso</InputLabel>
                      <Select {...field} label="Tipo de Proceso">
                        {processTypes.map((type) => (
                          <MenuItem key={type.value} value={type.value}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <span>{type.icon}</span>
                              {type.label}
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="inputQuantity"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Cantidad de Entrada (kg)"
                      type="number"
                      error={!!errors.inputQuantity}
                      helperText={errors.inputQuantity?.message}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <Controller
                  name="temperature"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Temperatura (°C)"
                      type="number"
                      error={!!errors.temperature}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <Controller
                  name="ph"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="pH"
                      type="number"
                      inputProps={{ min: 0, max: 14, step: 0.1 }}
                      error={!!errors.ph}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <Controller
                  name="moisture"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Humedad (%)"
                      type="number"
                      inputProps={{ min: 0, max: 100 }}
                      error={!!errors.moisture}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="operator"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Operador"
                      error={!!errors.operator}
                      helperText={errors.operator?.message}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="equipment"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth error={!!errors.equipment}>
                      <InputLabel>Equipo</InputLabel>
                      <Select {...field} label="Equipo">
                        {equipment.map((eq) => (
                          <MenuItem key={eq.id} value={eq.name}>
                            {eq.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name="notes"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Notas Adicionales"
                      multiline
                      rows={3}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              startIcon={isSubmitting ? <CircularProgress size={20} /> : <PlayIcon />}
            >
              {isSubmitting ? 'Iniciando...' : 'Iniciar Proceso'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Transformation;
