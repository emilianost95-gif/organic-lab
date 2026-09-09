import type { EverydayExample } from '@/types/learning';

/**
 * Química orgánica en la vida diaria.
 *
 * Sección informativa: muestra dónde aparecen estas sustancias en productos de
 * uso común. No describe mezclas, preparaciones ni experimentos.
 */
export const EVERYDAY_EXAMPLES: EverydayExample[] = [
  {
    id: 'vinagre',
    title: 'El vinagre de la ensalada',
    moleculeId: 'acido-etanoico',
    where: 'Cocina',
    explanation:
      'El vinagre es ácido etanoico disuelto en agua, entre un 4 % y un 8 %. El sabor ácido viene del grupo carboxilo -COOH.',
    category: 'alimentos',
  },
  {
    id: 'gas-cocina',
    title: 'El gas de la cocina',
    moleculeId: 'propano',
    where: 'Balón de gas y red domiciliaria',
    explanation:
      'El gas licuado de los balones es principalmente propano y butano; el gas natural de red es sobre todo metano. Todos son alcanos.',
    category: 'energia',
  },
  {
    id: 'gel-desinfectante',
    title: 'El gel desinfectante',
    moleculeId: 'etanol',
    where: 'Mochila y sala de clases',
    explanation:
      'El etanol en concentración alta desarma la envoltura de muchos microorganismos. Es el mismo alcohol que se forma al fermentar frutas o cereales.',
    category: 'salud-higiene',
  },
  {
    id: 'quitaesmalte',
    title: 'El quitaesmalte',
    moleculeId: 'propanona',
    where: 'Baño',
    explanation:
      'La acetona disuelve muy bien los esmaltes porque su grupo carbonilo se lleva bien con las resinas del esmalte.',
    category: 'casa',
  },
  {
    id: 'aroma-frutal',
    title: 'El olor a fruta de los caramelos',
    moleculeId: 'acetato-de-etilo',
    where: 'Golosinas, bebidas y frutas',
    explanation:
      'Los ésteres son los responsables de casi todos los aromas frutales. El acetato de etilo aporta el olor característico de la manzana.',
    category: 'alimentos',
  },
  {
    id: 'picadura-hormiga',
    title: 'La picadura de hormiga',
    moleculeId: 'acido-metanoico',
    where: 'Patio y jardín',
    explanation:
      'Las hormigas inyectan ácido metanoico al picar. Su nombre común, ácido fórmico, viene justamente de formica: hormiga en latín.',
    category: 'salud-higiene',
  },
  {
    id: 'pescado',
    title: 'El olor del pescado',
    moleculeId: 'metilamina',
    where: 'Feria y cocina',
    explanation:
      'Cuando el pescado pierde frescura se liberan aminas, y esas son las del olor fuerte. El limón lo disimula porque su ácido reacciona con ellas.',
    category: 'alimentos',
  },
  {
    id: 'plasticos',
    title: 'Las bolsas y envases de plástico',
    moleculeId: 'eteno',
    where: 'Supermercado',
    explanation:
      'Miles de moléculas de eteno se unen una tras otra formando polietileno, el plástico más usado del mundo. Un polímero es una cadena de carbono larguísima.',
    category: 'materiales',
  },
  {
    id: 'frutas-madurando',
    title: 'La fruta que madura sola',
    moleculeId: 'eteno',
    where: 'Frutero de la casa',
    explanation:
      'Las frutas liberan eteno al madurar y ese gas acelera la maduración de las que están al lado. Por eso conviene separar los plátanos maduros.',
    category: 'alimentos',
  },
  {
    id: 'soldadura',
    title: 'El soplete de soldadura',
    moleculeId: 'etino',
    where: 'Taller',
    explanation:
      'El etino (acetileno) mezclado con oxígeno da una llama que supera los 3000 °C, suficiente para cortar y unir acero.',
    category: 'energia',
  },
  {
    id: 'conservacion-muestras',
    title: 'Las muestras del laboratorio',
    moleculeId: 'metanal',
    where: 'Laboratorio del colegio',
    explanation:
      'El metanal disuelto en agua conserva tejidos biológicos porque detiene su descomposición. Se manipula siempre en lugares ventilados.',
    category: 'salud-higiene',
  },
  {
    id: 'refrigerante',
    title: 'El gas de la heladera',
    moleculeId: 'metilpropano',
    where: 'Cocina',
    explanation:
      'Muchas heladeras modernas usan isobutano como refrigerante: es un alcano ramificado que se evapora y condensa con facilidad.',
    category: 'casa',
  },
];

export const EVERYDAY_CATEGORIES: { id: EverydayExample['category']; label: string }[] = [
  { id: 'alimentos', label: 'Alimentos' },
  { id: 'casa', label: 'En la casa' },
  { id: 'salud-higiene', label: 'Salud e higiene' },
  { id: 'energia', label: 'Energía' },
  { id: 'materiales', label: 'Materiales' },
];
