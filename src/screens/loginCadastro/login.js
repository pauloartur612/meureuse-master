import { StatusBar } from 'expo-status-bar';
import React, {useState} from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Login({navigation}) {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <View style={styles.container}>

      <Text style={styles.appName}>ReUse!</Text>

      <View style={styles.loginContainer}>
        <Text style={styles.loginTitle}>LOGIN</Text>

        <Text style={styles.label}></Text>

        <TextInput
        placeholder="Email"
        placeholderTextColor="#666"
        style={styles.input}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        secureTextEntry={true}
        />

        <Text style={styles.label}></Text>

        <TextInput
          placeholder="Senha"
          placeholderTextColor="#666"
          style={styles.input}
          secureTextEntry={true}
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity style={styles.concluir}
        onPress={async() => {
            if(email && senha){
              const user = { email };
              await AsyncStorage.setItem('user', JSON.stringify(user));
              navigation.navigate('Home');
            } else{
              alert('Por favor, preencha email e senha');
            }
          }}
        >
          <Text style={styles.concluirText}>Concluir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.googleButton}
          onPress={() => navigation.navigate('Home')}
        >
          
          <Text style={styles.buttonText}>Log in com o Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.facebookButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.buttonText}>Log in com o Facebook</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('RedefinirSenha')}>
          <Text style={styles.forgotPassword}>Esqueceu sua senha?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 30,
    justifyContent: "flex-start",
    paddingTop: 80,
  },
  appName: {
    fontSize: 40,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 60,
  },
  loginContainer: {

  },
  loginTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 50,
    textAlign: "center",

  },
  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 5,
  },
  input: {
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    marginBottom: 30,
    fontSize: 16,
    color: "#000",
  },
  googleButton: {
    backgroundColor: "#d8d8d8ff",
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 20,
    borderColor: "#000",
    borderWidth: 1,
    marginTop: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  facebookButton: {
    backgroundColor: "#ffffff94",
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 80,
    borderColor: "#000",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  forgotPassword: {
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 20,
    textAlign: "center",
  },
});