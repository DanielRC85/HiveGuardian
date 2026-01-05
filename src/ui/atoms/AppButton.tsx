import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TouchableOpacityProps
} from 'react-native';
import { AppText } from './AppText';
import { theme } from '../../theme/tokens';

// Definimos los presets permitidos según solicitud
export type ButtonPreset = 'primary' | 'secondary' | 'danger' | 'outline';

interface AppButtonProps extends TouchableOpacityProps {
  /**
   * Texto a mostrar dentro del botón
   */
  title: string;
  /**
   * Acción al presionar
   */
  onPress: () => void;
  /**
   * Estilo visual predefinido
   * @default 'primary'
   */
  preset?: ButtonPreset;
  /**
   * Estado de carga (muestra spinner y bloquea interacción)
   */
  loading?: boolean;
  /**
   * Deshabilita la interacción
   */
  disabled?: boolean;
}

/**
 * Átomo de Botón Interactivo.
 * Implementa TouchableOpacity y utiliza AppText para consistencia tipográfica.
 * Cumple con RNF-01 (Atomic Design).
 */
export const AppButton = ({
  title,
  onPress,
  preset = 'primary',
  loading = false,
  disabled = false,
  style,
  ...props
}: AppButtonProps) => {

  // Lógica de colores según el preset
  const getColors = () => {
    switch (preset) {
      case 'primary':
        return { bg: theme.colors.primary, text: 'white', border: 'transparent' };
      case 'secondary':
        return { bg: theme.colors.secondary, text: 'black', border: 'transparent' };
      case 'danger':
        return { bg: theme.colors.danger, text: 'white', border: 'transparent' };
      case 'outline':
        return { bg: 'transparent', text: 'primary', border: theme.colors.primary };
      default:
        return { bg: theme.colors.primary, text: 'white', border: 'transparent' };
    }
  };

  const colors = getColors();

  // Estado efectivo (deshabilitado si está cargando o si disabled es true)
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.container,
        {
          backgroundColor: colors.bg as string,
          borderColor: colors.border as string,
          borderWidth: preset === 'outline' ? 1 : 0,
          opacity: disabled ? 0.5 : 1, // Feedback visual requerido
        },
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={preset === 'outline' ? theme.colors.primary : theme.colors.white}
          size="small"
        />
      ) : (
        <AppText
          variant="body"
          weight="bold"
          color={colors.text as keyof typeof theme.colors}
          style={styles.text}
        >
          {title}
        </AppText>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: 8, // Valor estándar (podría moverse a tokens si se desea)
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    minHeight: 48, // Estándar de accesibilidad móvil (44-48dp)
  },
  text: {
    textTransform: 'uppercase', // Opcional: Estilo común en botones
  }
});