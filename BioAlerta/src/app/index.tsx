

import { useState, useEffect } from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import Tarjeta from '../components/Tarjeta';

export default function Inicio() {
  const [mensaje, setMensaje] = useState(
    'Bienvenido a BioAlerta'
  );

  useEffect(() => {
    console.log('Pantalla de Inicio abierta');
  }, []);

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>BioAlerta</Text>

      <Text style={styles.subtitulo}>
        Tu bienestar importa
      </Text>

      <Tarjeta
        titulo="Organiza tu salud"
        descripcion="Encuentra tus secciones principales en un solo lugar."
      />

      <Tarjeta
        titulo="Citas médicas"
        descripcion="Organiza tus próximas citas médicas."
      />

      <Tarjeta
        titulo="Medicamentos"
        descripcion="Mantén organizada la información de tus medicamentos."
      />

      <Text style={styles.mensaje}>{mensaje}</Text>

      <Pressable
        style={styles.boton}
        onPress={() =>
          setMensaje('¡Gracias por utilizar BioAlerta!')
        }
      >
        <Text style={styles.textoBoton}>
          Comenzar
        </Text>
      </Pressable>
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
    fontSize: 30,
    fontWeight: 'bold',
    color: '#159C8C',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitulo: {
    textAlign: 'center',
    color: '#555555',
    marginBottom: 25,
  },
  mensaje: {
    textAlign: 'center',
    marginVertical: 10,
    color: '#555555',
  },
  boton: {
    backgroundColor: '#159C8C',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
