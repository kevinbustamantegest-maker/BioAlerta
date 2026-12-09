import { View, Text, StyleSheet } from 'react-native';

import Tarjeta from '../components/Tarjeta';

export default function Citas() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>
        Mis citas
      </Text>

      <Tarjeta
        titulo="Organización de citas"
        descripcion="En esta sección podrás organizar tus próximas citas médicas."
      />

      <Text style={styles.texto}>
        Próximamente disponible.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#E5F5F1',
    padding: 20,
  },
  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#159C8C',
    marginBottom: 20,
  },
  texto: {
    color: '#777777',
    textAlign: 'center',
    marginTop: 15,
  },
});