import { useState } from 'react';
import { View, Text, Button, StyleSheet, TextInput } from 'react-native';

export default function Tela1({ navigation }) {
  const [textoUsuario, setTextoUsuario] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>digite algo</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite algo aqui..."
        value={textoUsuario}
        onChangeText={setTextoUsuario} 
      />

      <Button
        title="enviar texto"
        onPress={() => navigation.navigate('Tela2', {
          textoDigitado: textoUsuario
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    marginBottom: 20,
  },
  input: {
    width: '90%',
    height: 45,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
    paddingHorizontal: 10,
    fontSize: 16,
  },
});