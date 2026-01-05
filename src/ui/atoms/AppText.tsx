// src/ui/atoms/AppText.tsx
import React from 'react';
import { Text, TextProps, StyleSheet, TextStyle } from 'react-native';
import { theme } from '../../theme/tokens'; // Importación absoluta o relativa según config

interface AppTextProps extends TextProps {
  children: React.ReactNode;
  /**
   * Variante tipográfica definida en tokens
   * @default 'body'
   */
  variant?: 'body' | 'title' | 'caption' | 'label';
  /**
   * Peso de la fuente
   * @default 'regular'
   */
  weight?: keyof typeof theme.typography.weight;
  /**
   * Color del texto (Clave de theme.colors)
   * @default 'text'
   */
  color?: keyof typeof theme.colors;
  /**
   * Centrar texto
   */
  centered?: boolean;
}

/**
 * Átomo fundamental de Texto.
 * Utiliza estrictamente los Tokens de Diseño definidos en RNF-01.
 */
export const AppText = ({
  children,
  variant = 'body',
  weight = 'regular',
  color = 'text',
  centered = false,
  style,
  ...props
}: AppTextProps) => {

  // Mapeo de variantes a tamaños de fuente
  const getFontSize = () => {
    switch (variant) {
      case 'title': return theme.typography.size.xl;
      case 'label': return theme.typography.size.sm;
      case 'caption': return theme.typography.size.xs;
      case 'body':
      default: return theme.typography.size.md;
    }
  };

  const textStyle: TextStyle = {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: getFontSize(),
    fontWeight: theme.typography.weight[weight] as TextStyle['fontWeight'],
    color: theme.colors[color],
    textAlign: centered ? 'center' : 'auto',
  };

  return (
    <Text style={[textStyle, style]} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({}); // Preparado para estilos estáticos si fuera necesario
