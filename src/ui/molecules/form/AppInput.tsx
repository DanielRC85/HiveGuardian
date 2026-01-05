import React, { useState } from 'react';
import {
  TextInput,
  View,
  StyleSheet,
  TextInputProps,
  ViewStyle
} from 'react-native';
// Importamos desde el Barril que acabamos de crear (Clean Import)
import { AppText } from '../../atoms';
import { theme } from '../../../theme/tokens';

interface AppInputProps extends TextInputProps {
  /**
   * Etiqueta del campo
   */
  label: string;
  /**
   * Mensaje de error (si existe, activa el estado visual de error)
   */
  error?: string;
  /**
   * Estilos adicionales para el contenedor
   */
  containerStyle?: ViewStyle;
}

/**
 * Molécula de Formulario: Input con Label y manejo de Errores.
 * Combina: Átomo AppText + TextInput Nativo.
 */
export const AppInput = ({
  label,
  error,
  containerStyle,
  style,
  ...props
}: AppInputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  // Lógica de color del borde:
  // 1. Si hay error -> Danger (Rojo)
  // 2. Si tiene foco -> Primary (Verde)
  // 3. Inactivo -> Gray (Gris)
  const getBorderColor = () => {
    if (error) return theme.colors.danger;
    if (isFocused) return theme.colors.primary;
    return theme.colors.grayMedium; // Asegúrate de tener este color en tokens o usa uno similar
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {/* 1. Label (Átomo) */}
      <AppText
        variant="label"
        weight="bold"
        style={styles.label}
      >
        {label}
      </AppText>

      {/* 2. Input Nativo estandarizado */}
      <TextInput
        style={[
          styles.input,
          { borderColor: getBorderColor() },
          style,
        ]}
        placeholderTextColor={theme.colors.grayMedium}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />

      {/* 3. Mensaje de Error (Renderizado condicional) */}
      {error && (
        <AppText
          variant="caption"
          color="danger"
          style={styles.errorText}
        >
          {error}
        </AppText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
    width: '100%',
  },
  label: {
    marginBottom: theme.spacing.xs,
    color: theme.colors.grayDark, // Opcional: contraste visual para labels
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 8, // Podría venir de tokens.borderRadius
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.white,
    color: theme.colors.text,
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: theme.typography.size.md,
  },
  errorText: {
    marginTop: theme.spacing.xs,
  },
});