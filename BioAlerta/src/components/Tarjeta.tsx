
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  titulo: string;
  descripcion: string;
};

export default function Tarjeta({ titulo, descripcion }: Props) {
  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.descripcion}>{descripcion}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#159C8C',
    marginBottom: 8,
  },
  descripcion: {
    fontSize: 14,
    color: '#555555',
  },
});
