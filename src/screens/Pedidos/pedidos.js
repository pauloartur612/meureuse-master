import React, {useState} from "react";
import { View, Text, TouchableOpacity, StyleSheet,  FlatList, Image, TextInput, } from "react-native";

export default function Pedidos({navigation}) {
  const pedidos = [
    { id: "1", titulo: "Camisa verde", status: "22/08/2025" },
    { id: "2", titulo: "Vaso de plantas", status: "23/04/2025" },
    { id: "3", titulo: "Gasolina", status: "03/08/2025" },
  ];

  const [descricao, setDescricao] = useState("");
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

        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 16, marginTop: -10, }}>
            <Text style={styles.titulo}>O seu produto foi entregue!</Text>

            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 50, marginTop:20, }}>
                <Image source={require('../../../assets/redefinir.png')} style={{ width: 60, height: 60, marginLeft: 5 }}/>
                <Text style={styles.dados}>30/08/25 às 9h30</Text> 
            </View>

            <TextInput style={[styles.input, {width: "85%", alignSelf: "center"}]} 
            placeholder="Avalie o produto e a troca com João Gomes" multiline blurOnSubmit={true} returnKeyType="done" value={descricao} 
            onChangeText={setDescricao} onSubmitEditing={() => { }}
            />

            <TouchableOpacity style={{ backgroundColor: "#ccc", paddingVertical: 6, paddingHorizontal: 50, borderRadius: 8, marginTop:40, }}>
                <Text style={{ fontSize: 18, fontWeight: "bold", color: "#000" }}></Text>
            </TouchableOpacity>
        </View>


        <View style={{marginBottom: 20, }}>
            <Text style={{fontSize: 25, marginLeft: 18,}}>Últimas entregas</Text>

            <FlatList
                data={pedidos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                <View style={styles.card}>
                    <Text style={styles.cardTitulo}>{item.titulo}</Text>
                    <Text style={styles.cardStatus}>{item.status}</Text>
                </View>
                )}
            />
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
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    marginHorizontal: 20,
  },
  cardTitulo: {
    fontSize: 15,
    fontWeight: "bold",
  },
  cardStatus: {
    fontSize: 14,
    marginTop: 4,
    color: "#555",
  },
  input: {
    borderWidth: 1,
    borderColor: 'ccc',
    padding: 10,
    height: 130,
    width: 300,
  },
  dados: {
    marginLeft: 10,
    textAlign: "center", width: 60, alignSelf: "center",
  }

  
});
