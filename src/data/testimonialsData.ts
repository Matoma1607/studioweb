import { FaqItem } from '../types';

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Análisis & Estrategia',
    description: 'Charlamos por WhatsApp para comprender tus objetivos de negocio, público objetivo y preferencias de diseño.'
  },
  {
    step: '02',
    title: 'Propuesta de Diseño UI/UX',
    description: 'Definimos la estructura visual moderna, colores, fuentes y contenido para garantizar la mejor experiencia de usuario.'
  },
  {
    step: '03',
    title: 'Desarrollo & Programación',
    description: 'Desarrollamos tu sitio web con código limpio y moderno, optimizado para carga rápida y adaptabilidad completa en teléfonos.'
  },
  {
    step: '04',
    title: 'Entrega & Publicación',
    description: 'Publicamos tu sitio en línea con integración directa a tu WhatsApp para recibir consultas de clientes de inmediato.'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    category: 'General',
    question: '¿Cuánto tiempo tarda el desarrollo de un sitio web?',
    answer: 'Un sitio web o landing page estándar se entrega en tiempo récord. Dependiendo de la complejidad y requisitos, coordinamos plazos claros desde el primer momento.'
  },
  {
    category: 'Pagos',
    question: '¿Cuáles son los medios de pago disponibles?',
    answer: 'Aceptamos efectivo y transferencia bancaria.'
  },
  {
    category: 'Proceso',
    question: '¿Cómo funciona la integración de consultas por WhatsApp?',
    answer: 'Configuramos los botones y formularios de tu web para que, al hacer clic en "Enviar", se abra automáticamente una conversación en tu WhatsApp con los datos del cliente.'
  },
  {
    category: 'Mantenimiento',
    question: '¿Necesito conocimientos técnicos para administrar mi web?',
    answer: 'Para nada. Entregamos sitios listos para usar y nos encargamos de dejarlos completamente funcionales.'
  }
];
