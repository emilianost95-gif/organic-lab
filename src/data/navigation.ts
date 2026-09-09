import {
  Atom,
  BookOpen,
  Bot,
  FlaskConical,
  GraduationCap,
  Grid3x3,
  Home,
  Info,
  ListChecks,
  ShoppingBasket,
  Target,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  path: string;
  label: string;
  /** Texto corto para la barra inferior en mobile. */
  short: string;
  description: string;
  icon: LucideIcon;
  /** Se muestra en la barra inferior de mobile. */
  primary?: boolean;
  /** Fase del plan en la que se implementa. */
  phase: number;
}

export const NAV_ITEMS: NavItem[] = [
  {
    path: '/',
    label: 'Inicio',
    short: 'Inicio',
    description: 'Panel principal de Organic Lab',
    icon: Home,
    primary: true,
    phase: 1,
  },
  {
    path: '/aprender',
    label: 'Aprender',
    short: 'Aprender',
    description: 'Ruta de aprendizaje en 6 módulos',
    icon: BookOpen,
    primary: true,
    phase: 2,
  },
  {
    path: '/grupos-funcionales',
    label: 'Grupos funcionales',
    short: 'Grupos',
    description: 'Tabla interactiva con buscador y filtros',
    icon: Grid3x3,
    phase: 3,
  },
  {
    path: '/laboratorio',
    label: 'Laboratorio',
    short: 'Lab',
    description: 'Explorá moléculas y su estructura',
    icon: FlaskConical,
    primary: true,
    phase: 4,
  },
  {
    path: '/constructor',
    label: 'Construir molécula',
    short: 'Construir',
    description: 'Armá tu propia molécula y comprobá si es válida',
    icon: Wrench,
    phase: 5,
  },
  {
    path: '/desafio',
    label: 'Desafío Orgánico',
    short: 'Desafío',
    description: 'Identificá una molécula en 5 pasos',
    icon: Target,
    phase: 6,
  },
  {
    path: '/quiz',
    label: 'Quiz',
    short: 'Quiz',
    description: 'Evaluación por niveles con explicación de cada respuesta',
    icon: ListChecks,
    primary: true,
    phase: 6,
  },
  {
    path: '/progreso',
    label: 'Mi progreso',
    short: 'Progreso',
    description: 'Tu avance, puntaje y reflexiones',
    icon: TrendingUp,
    phase: 7,
  },
  {
    path: '/asistente',
    label: 'Pregúntale a la Química',
    short: 'Asistente',
    description: 'Asistente educativo que funciona sin internet',
    icon: Bot,
    phase: 8,
  },
  {
    path: '/vida-cotidiana',
    label: 'En la vida cotidiana',
    short: 'Vida real',
    description: 'Dónde aparece la química orgánica todos los días',
    icon: ShoppingBasket,
    phase: 2,
  },
  {
    path: '/profesor',
    label: 'Modo Profesor',
    short: 'Profesor',
    description: 'Objetivos de aprendizaje y resultados generales',
    icon: GraduationCap,
    phase: 9,
  },
  {
    path: '/acerca',
    label: 'Acerca del proyecto',
    short: 'Acerca',
    description: 'De qué se trata Organic Lab y con qué está hecho',
    icon: Info,
    phase: 1,
  },
];

/** Los 8 accesos del panel principal, en el orden pedido. */
export const DASHBOARD_ACTIONS = [
  { path: '/aprender', label: 'Comenzar aprendizaje', icon: BookOpen, featured: true },
  { path: '/laboratorio', label: 'Laboratorio', icon: FlaskConical },
  { path: '/grupos-funcionales', label: 'Grupos funcionales', icon: Grid3x3 },
  { path: '/constructor', label: 'Construir molécula', icon: Wrench },
  { path: '/desafio', label: 'Desafío', icon: Target },
  { path: '/quiz', label: 'Quiz', icon: ListChecks },
  { path: '/progreso', label: 'Mi progreso', icon: TrendingUp },
  { path: '/asistente', label: 'Pregúntale a la Química', icon: Bot },
] satisfies { path: string; label: string; icon: LucideIcon; featured?: boolean }[];

export const BRAND_ICON = Atom;
