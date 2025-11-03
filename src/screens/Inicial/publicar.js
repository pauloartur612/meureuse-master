import React, {useState, useRef} from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ScrollView, FlatList } from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Publicar({navigation}) {
  const scrollRef = useRef(null);

  const [nome, setNome] = useState("");
  const [selected, setSelected] = useState("");
  const [open, setOpen] = useState(false);
  const categorias = ["Esporte", "Saúde", "Tecnologia", "Arte"];
  const scrollToSection = (y) => {
    scrollRef.current?.scrollTo({ y, animated: true });
  };

  const [selected2, setSelected2] = useState("");
  const [open2, setOpen2] = useState(false);
  const categorias2 = ["Novo", "Usado", "Reformado"];

  const [foto, setFoto] = useState(null);

  const tirarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      alert("Permissão para acessar a câmera é necessária!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.5,
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  const salvarPublicacao = async () => {
    if (!nome || !descricao || !selected || !selected2 || !foto) {
      alert("Preencha todos os campos e tire uma foto!");
      return;
    }

    const novaPublicacao = {
      id: Date.now().toString(),
      nome,
      descricao,
      categoria: selected,
      estado: selected2,
      foto,
    };

    try {
      const existentes = await AsyncStorage.getItem("publicacoes");
      const lista = existentes ? JSON.parse(existentes) : [];
      lista.push(novaPublicacao);
      await AsyncStorage.setItem("publicacoes", JSON.stringify(lista));

      
      setNome("");
      setDescricao("");
      setSelected("");
      setSelected2("");
      setFoto(null);

      
      navigation.navigate("Publicacoes");
    } catch (error) {
      console.log("Erro ao salvar publicação:", error);
    }
  };

  const [descricao, setDescricao] = useState("");
  
  return (
    <View style={{ flex: 1 }}>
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

      <Text style={{ fontSize: 18, padding: 20, fontWeight: "bold", marginBottom: -10 }}>Editar/Criar Publicações</Text>

      {foto && <Image source={{ uri: foto }} style={{ width: 120, height: 120, marginTop: 1, marginLeft: 18, }} />}

       <TextInput
        style={styles.inputNome}
        placeholder="Digite o nome do produto"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={{ fontSize: 18, padding: 20, fontWeight: "bold", marginBottom: 8 }}>Descrição</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite aqui..."
        multiline
        blurOnSubmit={true}
        returnKeyType="done"
        value={descricao}          
        onChangeText={setDescricao} 
        onSubmitEditing={() => {
        console.log('Texto concluído');
        }}
      />
      
      <View>
      <Text style={{ fontSize: 18, padding: 20, fontWeight: "bold", marginBottom: 8 }}>Categoria</Text>

      <TouchableOpacity 
        style={styles.dropdown} 
        onPress={() => setOpen(!open)}
      >
        <Text>{selected}</Text>
        <Text>{open ? "▲" : "▼"}</Text>
      </TouchableOpacity>
      {open && categorias.map((item, index) => (
        <TouchableOpacity key={index} onPress={() => { setSelected(item); setOpen(false); }} style={styles.option}>
          <Text>{item}</Text>
        </TouchableOpacity>
      ))}
    </View>

      
      
      <Text style={{ fontSize: 18, padding: 20, fontWeight: "bold", marginBottom: 8 }}>Estado de Conservação</Text>
      <TouchableOpacity style={styles.dropdown} onPress={() => setOpen2(!open2)}>
        <Text>{selected2}</Text>
        <Text>{open2 ? "▲" : "▼"}</Text>
      </TouchableOpacity>
      {open2 && categorias2.map((item, index) => (
        <TouchableOpacity key={index} onPress={() => { setSelected2(item); setOpen2(false); }} style={styles.option}>
          <Text>{item}</Text>
        </TouchableOpacity>
      ))}


      
      <View style={{ 
        flexDirection: "row", 
        justifyContent: "space-between", 
        marginTop: 30 
      }}>

        <TouchableOpacity 
          style={[styles.publicacaoButton, { flex: 1, marginRight: 5 }]} 
          onPress={tirarFoto}
        >
          <Text style={styles.buttonText}>Tirar Foto</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.publicacaoButton, { flex: 1, marginHorizontal: 5 }]} 
          onPress={salvarPublicacao}
        >
          <Text style={styles.buttonText}>Publicar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.publicacaoButton, { flex: 1, marginLeft: 5 }]}
          onPress={() => navigation.navigate("Publicacoes")}
        >
          <Text style={styles.buttonText}>Publicações</Text>
        </TouchableOpacity>
      </View>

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
  content: {
    paddingTop: 10,
  },
  section: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
  imagm: {
    width: 10,
    height: 10
  },
  appName: {
    fontSize: 20,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: 'ccc',
    borderRadius: 10,
    padding: 10,
    height: 80,
    width: 300,
    marginLeft: 18,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    width: 160,
    marginLeft: 30,
  },
  option: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    padding: 10,
    marginBottom: 5,
  },
  
  inputNome: {
    borderWidth: 1,
    borderColor: 'ccc',
    borderRadius: 10,
    padding: 10,
    height: 40,
    width: 300,
    marginLeft: 18,
    marginTop: 6,
  },

  publicacaoButton: {
    backgroundColor: "#ccc",
    padding: 5,
    borderRadius: 8,
    alignItems: "center",
  },
  
  buttonText: {
    color: "#000000ff",
    fontWeight: "bold",
  },
  
  
});