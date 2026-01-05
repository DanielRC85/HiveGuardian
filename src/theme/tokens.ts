// src/theme/tokens.ts

/**
 * HIVE DESIGN TOKENS
 * Sistema de diseño centralizado para garantizar consistencia visual.
 * Cumple con RNF-01.
 */

export const colors = {
  // Paleta Principal (Solicitud del Usuario)
  primary: '#2ECC71',    // Verde Éxito/Seguro
  secondary: '#F1C40F',  // Amarillo Advertencia/Atención
  danger: '#E74C3C',     // Rojo Crítico/Emergencia

  // Neutros
  white: '#FFFFFF',
  black: '#000000',
  grayLight: '#F5F5F5',
  grayMedium: '#9E9E9E',
  grayDark: '#212121',

  // Fondo
  background: '#F5F5F5',
  text: '#212121',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const typography = {
  // Usamos fuentes del sistema por defecto para Fase 1 (Performance)
  fontFamily: {
    regular: 'System',
    bold: 'System',
  },
  size: {
    xs: 12,
    sm: 14,
    md: 16, // Base body text
    lg: 20,
    xl: 24, // Títulos
    xxl: 32,
  },
  weight: {
    regular: '400',
    bold: '700',
  } as const, // 'as const' asegura tipado estricto en TS
};

// Exportamos el objeto Theme completo para consumo fácil
export const theme = {
  colors,
  spacing,
  typography,
};

export type Theme = typeof theme;