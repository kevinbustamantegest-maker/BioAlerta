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