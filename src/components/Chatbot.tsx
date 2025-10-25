'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  IconButton,
  Typography,
  Avatar,
  Fade,
  Slide,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  Send as SendIcon,
  Chat as ChatIcon,
  Close as CloseIcon,
  SmartToy as BotIcon,
  Person as PersonIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
  suggestions?: string[];
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "¡Hola! ¡Qué gusto conocerte! 😊\n\nSoy el asistente virtual de Agrovicamp y estoy súper emocionado de ayudarte hoy. Estoy aquí para resolver todas tus dudas sobre nuestra plataforma de gestión de residuos agroindustriales.\n\n¿Hay algo específico en lo que te pueda ayudar? Puedo contarte sobre nuestros servicios, beneficios, cómo funciona todo, o cualquier otra cosa que necesites saber.\n\n¡Estoy aquí para ti! 🌱",
      isBot: true,
      timestamp: new Date(),
      suggestions: [
        "¿Qué es Agrovicamp?",
        "¿Cómo funciona el sistema?",
        "¿Cuáles son los beneficios?",
        "¿Cómo puedo registrarme?"
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const knowledgeBase = {
    "que es agrovicamp": {
      response: "¡Hola! Te cuento que Agrovicamp es como un puente inteligente que conecta a todos los actores del campo. Imagínate que tienes residuos de tu cosecha que normalmente botarías, pero nosotros los convertimos en oportunidades. Conectamos campesinos como tú, con recolectores especializados y empresas que transforman esos residuos en productos valiosos. Todo esto usando tecnología de punta como inteligencia artificial y blockchain para que sea súper eficiente y transparente. Es básicamente transformar lo que antes era basura en dinero 💰",
      suggestions: ["¿Cómo funciona exactamente?", "¿Qué beneficios obtengo?", "¿Es difícil de usar?"]
    },
    "como funciona": {
      response: "¡Excelente pregunta! Te explico de manera súper sencilla cómo funciona nuestro sistema. Tenemos 4 pilares fundamentales que trabajan en equipo:\n\n🌱 **Recolección Inteligente**: Nuestro sistema identifica automáticamente qué residuos tienes y cuándo es el mejor momento para recogerlos.\n\n🔄 **Transformación Eficiente**: Los residuos se procesan de manera óptima para convertirlos en productos valiosos.\n\n🚚 **Distribución Optimizada**: Usamos IA para encontrar las rutas más eficientes y reducir costos.\n\n📊 **Análisis de Datos**: Todo se monitorea en tiempo real para mejorar continuamente.\n\nLo mejor es que todo es automático y transparente. ¡Tú solo te enfocas en tu cultivo!",
      suggestions: ["¿Qué tecnología usan?", "¿Cómo sé que funciona bien?", "¿Puedo ver el proceso?"]
    },
    "beneficios": {
      response: "¡Los beneficios son increíbles! Te doy números reales que hemos logrado con nuestros clientes:\n\n📈 **Para el medio ambiente**: Reducimos el desperdicio hasta un 80% y las emisiones de CO₂ en un 60%. ¡Imagínate el impacto!\n\n💰 **Para tu bolsillo**: Los campesinos generan ingresos adicionales vendiendo lo que antes botaban, y ahorran hasta 40% en costos de disposición.\n\n🔍 **Trazabilidad total**: Sabes exactamente qué pasó con tus residuos desde que los entregaste hasta que se transformaron.\n\n🌍 **Economía circular**: Contribuyes a un sistema sostenible que beneficia a todos.\n\n¿Sabías que un solo campesino puede generar hasta $500.000 pesos adicionales al mes solo con sus residuos? ¡Es dinero que antes se iba a la basura!",
      suggestions: ["¿Cómo calculan mis ganancias?", "¿Hay casos de éxito?", "¿Cuánto tiempo toma ver resultados?"]
    },
    "registrarse": {
      response: "¡Registrarse es súper fácil! Solo necesitas 2 minutos de tu tiempo:\n\n1️⃣ Haz clic en 'Iniciar Sesión' (arriba a la derecha)\n2️⃣ Selecciona 'Registrarse'\n3️⃣ Llena tus datos básicos: nombre, email y contraseña\n4️⃣ ¡Listo! Ya estás en el sistema\n\nEs completamente **gratis** y sin compromisos. Una vez registrado, podrás:\n- Ver el dashboard con tus métricas\n- Programar recolecciones\n- Seguir el rastro de tus residuos\n- Acceder a reportes detallados\n\n¿Te parece bien? ¡Es más fácil que crear una cuenta en redes sociales! 😊",
      suggestions: ["¿Qué información necesito?", "¿Es seguro mis datos?", "¿Puedo probar antes de registrarme?"]
    },
    "tipos de residuos": {
      response: "¡Trabajamos con prácticamente todos los residuos del campo! Te cuento los principales:\n\n🍌 **Residuos de frutas**: Cáscaras de plátano, mango, naranja, etc.\n🥬 **Restos vegetales**: Hojas, tallos, raíces de hortalizas\n🌾 **Residuos de cultivos**: Paja, bagazo de caña, restos de arroz\n☕ **Residuos de café**: Pulpa, cáscara del grano\n🌱 **Material orgánico**: Cualquier desecho que se pueda compostar\n\nLo genial es que **todo se aprovecha**. Por ejemplo, las cáscaras de plátano se convierten en compost premium, el bagazo de caña en biogás, y los restos de café en fertilizante orgánico.\n\n¿Tienes algún tipo específico de residuo? Te puedo contar exactamente qué se puede hacer con él 😊",
      suggestions: ["¿Aceptan residuos químicos?", "¿Hay restricciones de cantidad?", "¿Cómo los clasifico?"]
    },
    "calidad": {
      response: "¡La calidad es nuestra prioridad número uno! Te explico cómo garantizamos que todo sea perfecto:\n\n🔒 **Trazabilidad con Blockchain**: Cada residuo tiene un 'DNI' digital. Sabes exactamente de dónde vino, cómo se procesó y dónde terminó.\n\n🧪 **Análisis de Laboratorio**: Todos los productos finales pasan por pruebas de calidad rigurosas.\n\n👀 **Inspecciones Regulares**: Nuestro equipo supervisa todo el proceso constantemente.\n\n🏆 **Certificaciones Internacionales**: Cumplimos con los más altos estándares de calidad.\n\n⭐ **Sistema de Calificación**: Los proveedores son evaluados continuamente.\n\nEs como tener un sello de garantía en cada paso del proceso. Si algo no cumple nuestros estándares, no sale al mercado. ¡Así de simple y así de seguro!",
      suggestions: ["¿Qué certificaciones tienen?", "¿Cómo reporto un problema?", "¿Hay garantía de devolución?"]
    },
    "costos": {
      response: "¡Entiendo tu preocupación por los costos! Te cuento la verdad: nuestros precios son súper transparentes y competitivos.\n\n💡 **Para campesinos**: Ahorras hasta 40% en costos de disposición. En lugar de pagar por botar tus residuos, ¡recibes dinero por ellos!\n\n🏭 **Para transformadores**: Reduces tus costos de materia prima en 30%. Es como comprar materia prima a precio de residuo.\n\n📊 **Planes flexibles**: No hay contratos rígidos. Pagas según lo que uses.\n\n🎯 **Sin sorpresas**: Todos los costos están claros desde el principio.\n\nTe doy un ejemplo real: Un campesino que antes gastaba $200.000 mensuales en disposición, ahora gana $300.000 vendiendo sus residuos. ¡Es una diferencia de $500.000 al mes!\n\n¿Te gustaría que te haga una cotización personalizada? Es gratis y sin compromisos 😊",
      suggestions: ["¿Hay planes de prueba?", "¿Cómo calculan los precios?", "¿Puedo cambiar de plan?"]
    },
    "contacto": {
      response: "¡Estoy aquí para ayudarte! Puedes contactarnos de varias formas súper fáciles:\n\n📧 **Email**: info@agrovicamp.com (respondemos en menos de 24 horas)\n📞 **Teléfono**: +57 (1) 234-5678 (lunes a viernes 8AM-6PM)\n💬 **WhatsApp**: +57 300 123-4567 (respuesta inmediata)\n🏢 **Oficina**: Bogotá, Colombia (visitas con cita previa)\n\nTambién puedes usar este chat para preguntas rápidas, o si necesitas algo más específico, te conecto directamente con nuestro equipo de expertos.\n\n¿Hay algo en particular en lo que te pueda ayudar ahora mismo? 😊",
      suggestions: ["¿Tienen soporte 24/7?", "¿Atienden en otras ciudades?", "¿Puedo agendar una cita?"]
    },
    "tecnologia": {
      response: "¡Nuestra tecnología es de otro nivel! Te explico las herramientas que usamos:\n\n🤖 **Inteligencia Artificial**: Optimiza rutas de recolección, predice volúmenes de residuos y mejora la eficiencia constantemente.\n\n⛓️ **Blockchain**: Garantiza la trazabilidad total. Es imposible falsificar o perder información.\n\n📊 **Análisis Predictivo**: Anticipa tendencias y te ayuda a planificar mejor tus cultivos.\n\n🌐 **Internet de las Cosas (IoT)**: Sensores que monitorean todo en tiempo real.\n\n📱 **App Móvil**: Controlas todo desde tu celular, como si fuera un juego.\n\nEs como tener un asistente súper inteligente que nunca se cansa y siempre está aprendiendo para ayudarte mejor. ¡La tecnología al servicio del campo!",
      suggestions: ["¿Es difícil de usar?", "¿Necesito conocimientos técnicos?", "¿Funciona sin internet?"]
    },
    "casos de exito": {
      response: "¡Tenemos historias increíbles! Te cuento algunos casos reales:\n\n👨‍🌾 **Carlos, campesino de Cundinamarca**: Antes botaba 2 toneladas de residuos mensuales. Ahora gana $400.000 extra vendiendo esos mismos residuos.\n\n🏭 **Empresa de Compost en Boyacá**: Redujo sus costos de materia prima en 35% y aumentó su producción en 50%.\n\n🌱 **Cooperativa de 20 campesinos**: Juntos generan $8 millones mensuales adicionales solo con sus residuos.\n\n📈 **Granja de café en Huila**: Sus residuos de café ahora se convierten en fertilizante que venden a $15.000 el kilo.\n\n¿Sabías que en solo 6 meses, nuestros clientes han procesado más de 500 toneladas de residuos que antes se botaban? ¡Eso es como llenar 50 camiones!",
      suggestions: ["¿Puedo hablar con algún cliente?", "¿Hay testimonios?", "¿Cuánto tiempo toma ver resultados?"]
    }
  };

  const getBotResponse = (userMessage: string): { response: string; suggestions: string[] } => {
    const message = userMessage.toLowerCase();
    
    // Debug: mostrar el mensaje procesado
    
    // Buscar coincidencias más específicas primero
    if (message.includes('que es agrovicamp') || message.includes('qué es agrovicamp') || message.includes('que es') || message.includes('qué es') || message.includes('agrovicamp') || message.includes('plataforma') || message.includes('empresa') || message.includes('compañía') || message.includes('compañia')) {
      console.log('Detectado: Qué es Agrovicamp');
      return knowledgeBase["que es agrovicamp"];
    }
    
    if (message.includes('como funciona') || message.includes('cómo funciona') || message.includes('funciona el sistema') || message.includes('funciona exactamente') || message.includes('funciona') || message.includes('sistema') || message.includes('proceso') || message.includes('como trabaja') || message.includes('cómo trabaja')) {
      console.log('Detectado: Cómo funciona');
      return knowledgeBase["como funciona"];
    }
    
    if (message.includes('beneficios') || message.includes('que beneficios') || message.includes('qué beneficios') || message.includes('que obtengo') || message.includes('qué obtengo') || message.includes('ventajas') || message.includes('ganancias') || message.includes('ahorro') || message.includes('que gano') || message.includes('qué gano')) {
      console.log('Detectado: Beneficios');
      return knowledgeBase["beneficios"];
    }
    
    if (message.includes('registrarse') || message.includes('registro') || message.includes('como registrarse') || message.includes('cómo registrarse') || message.includes('registrarme') || message.includes('crear cuenta') || message.includes('iniciar sesion') || message.includes('iniciar sesión') || message.includes('como me registro') || message.includes('cómo me registro')) {
      console.log('Detectado: Registrarse');
      return knowledgeBase["registrarse"];
    }
    
    if (message.includes('tipos de residuos') || message.includes('que residuos') || message.includes('qué residuos') || message.includes('residuos manejan') || message.includes('aceptan todos') || message.includes('que desechos') || message.includes('qué desechos') || message.includes('residuos aceptan')) {
      console.log('Detectado: Tipos de residuos');
      return knowledgeBase["tipos de residuos"];
    }
    
    if (message.includes('calidad') || message.includes('garantia') || message.includes('garantía') || message.includes('certificaciones') || message.includes('trazabilidad') || message.includes('como garantizan') || message.includes('cómo garantizan') || message.includes('aseguran')) {
      console.log('Detectado: Calidad');
      return knowledgeBase["calidad"];
    }
    
    if (message.includes('tecnologia') || message.includes('tecnología') || message.includes('que tecnologia') || message.includes('qué tecnología') || message.includes('ia') || message.includes('blockchain') || message.includes('inteligencia artificial') || message.includes('que herramientas') || message.includes('qué herramientas')) {
      console.log('Detectado: Tecnología');
      return knowledgeBase["tecnologia"];
    }
    
    if (message.includes('casos de exito') || message.includes('casos de éxito') || message.includes('testimonios') || message.includes('historias') || message.includes('clientes') || message.includes('experiencias') || message.includes('que han logrado') || message.includes('qué han logrado')) {
      console.log('Detectado: Casos de éxito');
      return knowledgeBase["casos de exito"];
    }
    
    if (message.includes('contacto') || message.includes('contactar') || message.includes('telefono') || message.includes('teléfono') || message.includes('email') || message.includes('whatsapp') || message.includes('como contactar') || message.includes('cómo contactar') || message.includes('comunicarse')) {
      console.log('Detectado: Contacto');
      return knowledgeBase["contacto"];
    }
    
    // Buscar coincidencias en la base de conocimiento (método original como respaldo)
    for (const [key, data] of Object.entries(knowledgeBase)) {
      if (message.includes(key) || key.includes(message)) {
        return data;
      }
    }

    // Respuestas por palabras clave
    if (message.includes('precio') || message.includes('costo') || message.includes('pagar') || message.includes('dinero') || message.includes('ganancia')) {
      return {
        response: "¡Ah, perfecto! Los costos son una de las preguntas más importantes. Te cuento la verdad sin rodeos:\n\n💰 **Para campesinos**: En lugar de pagar por botar tus residuos, ¡tú ganas dinero! Un campesino promedio puede generar entre $200.000 y $500.000 adicionales al mes.\n\n🏭 **Para empresas**: Reduces costos de materia prima hasta 30%. Es como comprar materia prima a precio de residuo.\n\n📊 **Transparencia total**: No hay letra pequeña ni costos ocultos. Todo está claro desde el principio.\n\n¿Te gustaría que te haga una cotización personalizada? Es gratis y te toma solo 2 minutos 😊",
        suggestions: ["¿Cómo calculan mis ganancias?", "¿Hay planes de prueba?", "¿Puedo cambiar de plan?"]
      };
    }

    if (message.includes('ayuda') || message.includes('problema') || message.includes('error') || message.includes('no funciona') || message.includes('tengo un problema')) {
      return {
        response: "¡No te preocupes! Estoy aquí para ayudarte a resolver cualquier problema. 😊\n\nPrimero, cuéntame específicamente qué está pasando:\n- ¿Es un problema técnico con la plataforma?\n- ¿Tienes dudas sobre el proceso?\n- ¿Algo no te quedó claro?\n\nUna vez que me cuentes, te ayudo paso a paso o te conecto directamente con nuestro equipo de soporte técnico que está súper capacitado para resolver cualquier cosa.\n\n¿Qué necesitas que te ayude a solucionar?",
        suggestions: ["¿Cómo reporto un problema técnico?", "¿Puedo hablar con soporte?", "¿Hay tutoriales disponibles?"]
      };
    }

    if (message.includes('gracias') || message.includes('perfecto') || message.includes('excelente') || message.includes('genial') || message.includes('increíble')) {
      return {
        response: "¡Ay, qué lindo! Me alegra muchísimo haber podido ayudarte 😊\n\nMe encanta cuando las personas se interesan por Agrovicamp porque sé que van a cambiar su vida para mejor. Es súper emocionante ver cómo los campesinos transforman sus residuos en oportunidades reales.\n\nSi en algún momento tienes más preguntas, dudas, o simplemente quieres contarme cómo te va con el sistema, ¡aquí estaré! No dudes en escribirme cuando quieras.\n\n¡Que tengas un día increíble! 🌱✨",
        suggestions: ["¿Hay algo más en lo que pueda ayudarte?", "¿Quieres conocer casos de éxito?", "¿Te gustaría registrarte?"]
      };
    }

    if (message.includes('hola') || message.includes('buenos días') || message.includes('buenas tardes') || message.includes('buenas noches')) {
      return {
        response: "¡Hola! ¡Qué gusto saludarte! 😊\n\nSoy el asistente virtual de Agrovicamp y estoy súper emocionado de conocerte. Estoy aquí para ayudarte con cualquier pregunta que tengas sobre nuestra plataforma de gestión de residuos agroindustriales.\n\n¿Hay algo específico en lo que te pueda ayudar hoy? Puedo contarte sobre nuestros servicios, beneficios, cómo funciona el sistema, o cualquier otra cosa que necesites saber.\n\n¡Estoy aquí para ti! 🌱",
        suggestions: ["¿Qué es Agrovicamp?", "¿Cómo funciona?", "¿Cuáles son los beneficios?"]
      };
    }

    if (message.includes('adios') || message.includes('chao') || message.includes('hasta luego') || message.includes('nos vemos')) {
      return {
        response: "¡Ay, qué pena que te vayas! 😊\n\nPero me alegra mucho haber podido ayudarte hoy. Recuerda que siempre estoy aquí cuando necesites información sobre Agrovicamp o cualquier cosa relacionada con la gestión de residuos.\n\n¡Que tengas un día increíble y espero verte pronto! 🌱✨\n\n¡Hasta la próxima!",
        suggestions: ["¿Hay algo más en lo que pueda ayudarte?", "¿Quieres mi información de contacto?", "¿Te gustaría registrarte antes de irte?"]
      };
    }

    // Respuesta por defecto
    return {
      response: "¡Uy, qué interesante pregunta! 🤔\n\nMe encanta que me hagas preguntas específicas porque eso me ayuda a darte la mejor respuesta posible. Aunque no tengo información detallada sobre ese tema específico en mi base de datos actual, puedo ayudarte de varias maneras:\n\n📚 **Información general**: Te puedo contar sobre Agrovicamp, nuestros servicios, beneficios y cómo funciona todo.\n\n👥 **Conexión humana**: Te puedo conectar con nuestro equipo de expertos que seguro saben exactamente lo que necesitas.\n\n🔍 **Explorar juntos**: Podemos explorar tu pregunta paso a paso para encontrar la mejor solución.\n\n¿Por cuál opción te inclinas? ¡Estoy súper emocionado de ayudarte! 😊",
      suggestions: ["¿Qué es Agrovicamp?", "¿Cómo funciona el sistema?", "¿Puedo hablar con un experto?", "¿Cuáles son los beneficios?"]
    };
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simular delay de respuesta del bot
    setTimeout(() => {
      const botResponse = getBotResponse(inputText);
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse.response,
        isBot: true,
        timestamp: new Date(),
        suggestions: botResponse.suggestions
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion);
    handleSendMessage();
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Botón flotante */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1000,
        }}
      >
        <Fade in={!isOpen}>
          <IconButton
            onClick={() => setIsOpen(true)}
            sx={{
              width: 64,
              height: 64,
              backgroundColor: '#2e7d32',
              color: 'white',
              boxShadow: '0 8px 32px rgba(46, 125, 50, 0.3)',
              '&:hover': {
                backgroundColor: '#1b5e20',
                transform: 'scale(1.1)',
              },
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <ChatIcon sx={{ fontSize: 28 }} />
          </IconButton>
        </Fade>
      </Box>

      {/* Chatbot */}
      <Slide direction="up" in={isOpen} mountOnEnter unmountOnExit>
        <Paper
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            width: { xs: 'calc(100vw - 48px)', sm: 400 },
            height: isExpanded ? 600 : 500,
            maxHeight: 'calc(100vh - 100px)',
            zIndex: 1001,
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
            borderRadius: 3,
            overflow: 'hidden',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          {/* Header */}
          <Box
            sx={{
              p: 2,
              backgroundColor: '#2e7d32',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', width: 32, height: 32 }}>
                <BotIcon />
              </Avatar>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  Asistente Agrovicamp
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>
                  En línea
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <IconButton
                size="small"
                onClick={() => setIsExpanded(!isExpanded)}
                sx={{ color: 'white' }}
              >
                {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </IconButton>
              <IconButton
                size="small"
                onClick={() => setIsOpen(false)}
                sx={{ color: 'white' }}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Messages */}
          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {messages.map((message) => (
              <Box
                key={message.id}
                sx={{
                  display: 'flex',
                  justifyContent: message.isBot ? 'flex-start' : 'flex-end',
                  alignItems: 'flex-start',
                  gap: 1,
                }}
              >
                {message.isBot && (
                  <Avatar sx={{ backgroundColor: '#4caf50', width: 32, height: 32 }}>
                    <BotIcon />
                  </Avatar>
                )}
                <Box
                  sx={{
                    maxWidth: '80%',
                    backgroundColor: message.isBot ? '#f5f5f5' : '#2e7d32',
                    color: message.isBot ? 'text.primary' : 'white',
                    p: 2,
                    borderRadius: 2,
                    position: 'relative',
                  }}
                >
                  <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                    {message.text}
                  </Typography>
                  {message.suggestions && message.suggestions.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="caption" sx={{ display: 'block', mb: 1, opacity: 0.7 }}>
                        Sugerencias:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {message.suggestions.map((suggestion, index) => (
                          <Chip
                            key={index}
                            label={suggestion}
                            size="small"
                            onClick={() => handleSuggestionClick(suggestion)}
                            sx={{
                              backgroundColor: message.isBot ? '#e8f5e8' : 'rgba(255, 255, 255, 0.2)',
                              color: message.isBot ? '#2e7d32' : 'white',
                              cursor: 'pointer',
                              '&:hover': {
                                backgroundColor: message.isBot ? '#c8e6c9' : 'rgba(255, 255, 255, 0.3)',
                              },
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
                {!message.isBot && (
                  <Avatar sx={{ backgroundColor: '#2196f3', width: 32, height: 32 }}>
                    <PersonIcon />
                  </Avatar>
                )}
              </Box>
            ))}
            <div ref={messagesEndRef} />
          </Box>

          {/* Input */}
          <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                ref={inputRef}
                fullWidth
                placeholder="Escribe tu mensaje..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                variant="outlined"
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  },
                }}
              />
              <IconButton
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                sx={{
                  backgroundColor: '#2e7d32',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: '#1b5e20',
                  },
                  '&:disabled': {
                    backgroundColor: '#e0e0e0',
                    color: '#9e9e9e',
                  },
                }}
              >
                <SendIcon />
              </IconButton>
            </Box>
          </Box>
        </Paper>
      </Slide>
    </>
  );
};

export default Chatbot;
