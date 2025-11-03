import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import {Image } from 'react-native';

export default function RedefinirSenha() {
  return (
    <View style={styles.container}>

        <Text style={styles.appName}>ReUse!</Text>

      <Text style={styles.title}>REDEFINIÇÃO DE SENHA</Text>

      <Image style={styles.imagem} source={require('../../../assets/redefinir.png')}/>
      
      <Text style={styles.envioLink}>Enviamos um link de redefinição para seu e-mail. Acesse-o para criar uma nova senha.</Text>

      <Text style={styles.reenvio}>Não recebeu o link?</Text>
      <Button title="Reenviar" onPress={() => alert('Instruções enviadas para seu e-mail!')} />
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
  title: {
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 6,
    padding: 10, 
    marginBottom: 20,
  },

  appName: {
    fontSize: 40,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 90,
  },

    title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 70,
    textAlign: "center",

  },

    reenvio: {
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: -17,
    textAlign: "center",
  },

  envioLink:{
    textAlign: "center",
    marginBottom: 70,
  },

  imagem:{
    marginBottom: 80,

  },

});