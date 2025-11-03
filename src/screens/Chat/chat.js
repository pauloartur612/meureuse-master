import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";

export default function Chat({navigation}) {
  const [mensagens, setMensagens] = useState([
    { id: "1", texto: "Olá, tudo bem?" },
    { id: "2", texto: "Oi! Tudo sim e você?" },
  ]);
  const [input, setInput] = useState("");

  const enviarMensagem = () => {
    if (input.trim() === "") return;

    const novaMensagem = {
      id: Date.now().toString(),
      texto: input,
    };

    setMensagens([...mensagens, novaMensagem]);
    setInput("");
  };

  return (
    <View style={styles.container}>

        <View style={styles.navbar}>
            <TouchableOpacity onPress={() => navigation.navigate("Home")}>
                <Text style={styles.link}>ReUse!</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate("Publicar")}>
                <Text style={styles.link}>Publicar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate("Publicacoes")}>
                <Text style={styles.link}>Minhas Publicações</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate("Pedidos")}>
                <Text style={styles.link}>Pedidos</Text>
            </TouchableOpacity>
        </View>
      
      <FlatList
        data={mensagens}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.mensagem}>
            <Text style={styles.texto}>{item.texto}</Text>
          </View>
        )}
      />

      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Digite sua mensagem..."
        />
        <TouchableOpacity style={styles.botaoEnviar} onPress={enviarMensagem}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    
  },
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#666",
    padding: 15,
  },
  link: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  mensagem: {
    backgroundColor: "#ddd",
    padding: 10,
    borderRadius: 6,
    marginVertical: 4,
    alignSelf: "flex-start", 
  },
  texto: {
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  botaoEnviar: {
    marginLeft: 8,
    backgroundColor: "#4CAF50",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
});