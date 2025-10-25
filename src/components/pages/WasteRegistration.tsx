'use client'

import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stepper,
  Step,
  StepLabel,
  Alert,
  Snackbar,
  CircularProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  LocationOn as LocationIcon,
  PhotoCamera as PhotoIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { WasteRegistrationForm, WasteType } from '@/types';

// Datos de ejemplo para tipos de residuos
const wasteTypes: WasteType[] = [
  {
    id: '1',
    name: 'Residuos Orgánicos',
    category: 'organico',
    description: 'Restos de comida, cáscaras, residuos vegetales',
    color: '#4caf50',
    icon: '🌱',
  },
  {
    id: '2',
    name: 'Plásticos',
    category: 'reciclable',
    description: 'Botellas, envases, bolsas de plástico',
    color: '#2196f3',
    icon: '♻️',
  },
  {
    id: '3',
    name: 'Residuos Peligrosos',
    category: 'peligroso',
    description: 'Productos químicos, baterías, medicamentos',
    color: '#f44336',
    icon: '⚠️',
  },
  {
    id: '4',
    name: 'Papel y Cartón',
    category: 'reciclable',
    description: 'Periódicos, cajas, documentos',
    color: '#ff9800',
    icon: '📄',
  },
];

// Esquema de validación
const schema = yup.object({
  wasteTypeId: yup.string().required('El tipo de residuo es obligatorio'),
  quantity: yup
    .number()
    .positive('La cantidad debe ser positiva')
    .required('La cantidad es obligatoria'),
  unit: yup.string().oneOf(['kg', 'ton']).required('La unidad es obligatoria'),
  source: yup.string().required('El origen es obligatorio'),
  location: yup.object({
    lat: yup.number().required(),
    lng: yup.number().required(),
    address: yup.string().required('La dirección es obligatoria'),
    zone: yup.string().required('La zona es obligatoria'),
  }),
  quality: yup.string().oneOf(['excelente', 'buena', 'regular', 'mala']).required(),
  notes: yup.string(),
});

const steps = [
  'Información Básica',
  'Ubicación',
  'Calidad y Detalles',
  'Confirmación',
];

const WasteRegistration: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [open, setOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<WasteRegistrationForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      quantity: 0,
      unit: 'kg',
      quality: 'buena',
      location: {
        lat: 4.6097, // Bogotá por defecto
        lng: -74.0817,
        address: '',
        zone: '',
      },
    },
  });

  const watchedValues = watch();

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
    reset();
  };

  const onSubmit = async (data: WasteRegistrationForm) => {
    setIsSubmitting(true);
    try {
      // Simular envío a API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSnackbar({
        open: true,
        message: 'Registro de residuo creado exitosamente',
        severity: 'success',
      });
      
      handleReset();
      setOpen(false);
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Error al crear el registro',
        severity: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Controller
                name="wasteTypeId"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.wasteTypeId}>
                    <InputLabel>Tipo de Residuo</InputLabel>
                    <Select {...field} label="Tipo de Residuo">
                      {wasteTypes.map((type) => (
                        <MenuItem key={type.id} value={type.id}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <span>{type.icon}</span>
                            <Box>
                              <Typography variant="body1">{type.name}</Typography>
                              <Typography variant="caption" color="textSecondary">
                                {type.description}
                              </Typography>
                            </Box>
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
              {errors.wasteTypeId && (
                <Typography color="error" variant="caption">
                  {errors.wasteTypeId.message}
                </Typography>
              )}
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <Controller
                name="quantity"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Cantidad"
                    type="number"
                    error={!!errors.quantity}
                    helperText={errors.quantity?.message}
                  />
                )}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <Controller
                name="unit"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Unidad</InputLabel>
                    <Select {...field} label="Unidad">
                      <MenuItem value="kg">Kilogramos (kg)</MenuItem>
                      <MenuItem value="ton">Toneladas (ton)</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>
            
            <Grid item xs={12}>
              <Controller
                name="source"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Origen del Residuo"
                    placeholder="Ej: Restaurante El Buen Sabor, Mercado Central..."
                    error={!!errors.source}
                    helperText={errors.source?.message}
                  />
                )}
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Ubicación del Residuo
              </Typography>
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <Controller
                name="location.address"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Dirección"
                    placeholder="Calle 123 #45-67"
                    error={!!errors.location?.address}
                    helperText={errors.location?.address?.message}
                  />
                )}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <Controller
                name="location.zone"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Zona"
                    placeholder="Ej: Centro, Norte, Sur..."
                    error={!!errors.location?.zone}
                    helperText={errors.location?.zone?.message}
                  />
                )}
              />
            </Grid>
            
            <Grid item xs={12}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#f5f5f5' }}>
                <LocationIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                <Typography variant="body2" color="textSecondary">
                  Mapa interactivo para seleccionar ubicación exacta
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  Lat: {watchedValues.location?.lat?.toFixed(4)} | 
                  Lng: {watchedValues.location?.lng?.toFixed(4)}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Controller
                name="quality"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.quality}>
                    <InputLabel>Calidad del Residuo</InputLabel>
                    <Select {...field} label="Calidad del Residuo">
                      <MenuItem value="excelente">Excelente - Sin contaminación</MenuItem>
                      <MenuItem value="buena">Buena - Mínima contaminación</MenuItem>
                      <MenuItem value="regular">Regular - Contaminación moderada</MenuItem>
                      <MenuItem value="mala">Mala - Alta contaminación</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
              {errors.quality && (
                <Typography color="error" variant="caption">
                  {errors.quality.message}
                </Typography>
              )}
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
                    rows={4}
                    placeholder="Información adicional sobre el residuo..."
                  />
                )}
              />
            </Grid>
            
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Fotografías del Residuo
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  startIcon={<PhotoIcon />}
                  component="label"
                >
                  Agregar Foto
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    multiple
                  />
                </Button>
              </Box>
            </Grid>
          </Grid>
        );

      case 3:
        const selectedWasteType = wasteTypes.find(t => t.id === watchedValues.wasteTypeId);
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Resumen del Registro
            </Typography>
            
            <Card sx={{ mb: 2 }}>
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Tipo de Residuo
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <span>{selectedWasteType?.icon}</span>
                      <Typography variant="body1">
                        {selectedWasteType?.name}
                      </Typography>
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Cantidad
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 1 }}>
                      {watchedValues.quantity} {watchedValues.unit}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Origen
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 1 }}>
                      {watchedValues.source}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Calidad
                    </Typography>
                    <Chip
                      label={watchedValues.quality?.charAt(0).toUpperCase() + watchedValues.quality?.slice(1)}
                      color={watchedValues.quality === 'excelente' ? 'success' : 
                             watchedValues.quality === 'buena' ? 'primary' :
                             watchedValues.quality === 'regular' ? 'warning' : 'error'}
                      sx={{ mt: 1 }}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Ubicación
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 1 }}>
                      {watchedValues.location?.address}, {watchedValues.location?.zone}
                    </Typography>
                  </Grid>
                  
                  {watchedValues.notes && (
                    <Grid item xs={12}>
                      <Typography variant="subtitle2" color="textSecondary">
                        Notas
                      </Typography>
                      <Typography variant="body1" sx={{ mt: 1 }}>
                        {watchedValues.notes}
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          </Box>
        );

      default:
        return 'Paso desconocido';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Registro de Residuos
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
          size="large"
        >
          Nuevo Registro
        </Button>
      </Box>

      {/* Lista de registros recientes */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Registros Recientes
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Aquí se mostrarán los registros de residuos más recientes...
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Dialog para nuevo registro */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" component="div">
            Nuevo Registro de Residuo
          </Typography>
        </DialogTitle>
        
        <DialogContent>
          <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          
          <Box sx={{ minHeight: 400 }}>
            {getStepContent(activeStep)}
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={handleBack}
            disabled={activeStep === 0}
            startIcon={<CancelIcon />}
          >
            Anterior
          </Button>
          
          <Box sx={{ flex: '1 1 auto' }} />
          
          {activeStep === steps.length - 1 ? (
            <Button
              onClick={handleSubmit(onSubmit)}
              variant="contained"
              startIcon={isSubmitting ? <CircularProgress size={20} /> : <CheckIcon />}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Guardando...' : 'Guardar Registro'}
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              variant="contained"
              endIcon={<AddIcon />}
            >
              Siguiente
            </Button>
          )}
        </DialogActions>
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

export default WasteRegistration;
