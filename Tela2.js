import { View, Text, Button, StyleSheet } from 'react-native';

export default function Tela2({ route, navigation }) {
  
  // 3. Recebe o parâmetro através de `route.params`
  const textoRecebido = route.params?.textoDigitado || 'Nada foi digitado';

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>então algo foi digitado</Text>

      <Text style={styles.textoRecebidoLabel}>voce digitou :</Text>
      <Text style={styles.textoRecebido}>{textoRecebido}</Text>
      
      <Button
        title="voltar e digitar novamente"
        onPress={() => navigation.goBack()}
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
  textoRecebidoLabel: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 5,
  },
  textoRecebido: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  }
});