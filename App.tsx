import React from 'react';
import { SafeAreaView, StatusBar, View, Alert } from 'react-native';

// Importamos tus componentes creados
import { AppText, AppButton } from './src/ui/atoms';
import { AppInput } from './src/ui/molecules/form/AppInput';
import { theme } from './src/theme/tokens';

const App = (): React.JSX.Element => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />

      <View style={{ flex: 1, padding: theme.spacing.lg, justifyContent: 'center' }}>

        {/* 1. Prueba de Tipografía */}
        <AppText variant="title" centered style={{ marginBottom: 10 }}>
          HIVE Guardián
        </AppText>
        <AppText variant="body" centered color="muted" style={{ marginBottom: 40 }}>
          Prueba de Componentes V1.1
        </AppText>

        {/* 2. Prueba de Molécula (Input) */}
        <AppInput
          label="Correo Electrónico"
          placeholder="ejemplo@hive.com"
          keyboardType="email-address"
        />

        <AppInput
          label="Contraseña"
          placeholder="******"
          secureTextEntry
          error="Prueba de error visual" // Para ver el borde rojo
        />

        <View style={{ height: 20 }} />

        {/* 3. Prueba de Átomos (Botones) */}
        <AppButton
          title="Iniciar Sesión"
          onPress={() => Alert.alert('HIVE', '¡El botón Primary funciona!')}
        />

        <View style={{ height: 10 }} />

        <AppButton
          title="Crear Cuenta"
          preset="outline"
          onPress={() => Alert.alert('HIVE', '¡El botón Outline funciona!')}
        />

        <View style={{ height: 10 }} />

        <AppButton
          title="ALERTA DE PÁNICO"
          preset="danger"
          onPress={() => Alert.alert('EMERGENCIA', 'Botón de pánico activado')}
        />

      </View>
    </SafeAreaView>
  );
};

export default App;