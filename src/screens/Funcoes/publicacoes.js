import React, { useEffect, useState } from "react";
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ScrollView, FlatList } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";

export default function Publicacoes({navigation}) {
  const [publicacoes, setPublicacoes] = useState([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    const carregar = async () => {
      const data = await AsyncStorage.getItem("publicacoes");
      setPublicacoes(data ? JSON.parse(data) : []);
    };
    if (isFocused) carregar();
  }, [isFocused]);

  const apagarPublicacao = async (id) => {
    try {
      const novasPublicacoes = publicacoes.filter(pub => pub.id !== id);
      await AsyncStorage.setItem("publicacoes", JSON.stringify(novasPublicacoes));
      setPublicacoes(novasPublicacoes); 
    } catch (error) {
      console.log("Erro ao apagar publicação: ", error);
    }
  };

  return (

    
    <View style={{ flex: 1,}}>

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

      <Image style={{ width: 100, height: 100, borderRadius: 50, alignSelf: "center", marginBottom: 20, }} source={require("../../../assets/perfil.png")}/>

      <Text style={styles.nome}>Nome</Text>

      <View style={styles.navbarDados}> 
        <View style={{ flexDirection: "row", alignItems: "center", }}>
          <Image 
            source={require('../../../assets/imagensPublicações/bola.png')} 
            style={{ width: 20, height: 20, marginLeft: 5 }} 
          />
          <Text style={styles.dados}>SP</Text> 
        </View>         
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image 
            source={require('../../../assets/imagensPublicações/bola.png')} 
            style={{ width: 20, height: 20, marginLeft: 5 }} 
          />
          <Text style={styles.dados}>itens</Text> 
        </View>  
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image 
            source={require('../../../assets/imagensPublicações/estrela.png')} 
            style={{ width: 20, height: 20, marginLeft: 5 }} 
          />
          <Text style={styles.dados}>4.2</Text> 
        </View>    
      </View>

      <Text style={{ textAlign: "center", marginBottom: 30, width: 300, alignSelf: "center", }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</Text>
      
      <FlatList
        data={publicacoes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 20 }}>
            {item.foto && <Image source={{ uri: item.foto }} style={{ width: 100, height: 100, marginBottom: 5 }} />}
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.nome}</Text>
            <Text>{item.descricao}</Text>
            <Text>Categoria: {item.categoria}</Text>
            <Text>Estado: {item.estado}</Text>

            <TouchableOpacity
              style={{ backgroundColor: "#ccc", padding: 5, marginTop: 5, borderRadius: 5, width: 100, }}
              onPress={() => apagarPublicacao(item.id)}
            >
              <Text style={{ color: "white", fontWeight: "bold"}}>Apagar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#666",
    padding: 15,
    marginBottom: 10,
  },
  link: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  nome: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  navbarDados: {
    flexDirection: "row",
    color: "#000",
    justifyContent: "space-around",
    padding: 15,
    marginBottom: 10,
  },
  dados: {
    marginLeft: 5,
  }
});