import React, {useState, useRef, useEffect} from 'react';
import MapView, { Marker } from "react-native-maps";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, TextInput, Modal, Switch } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Home({ navigation }) {

     const [modalFiltroVisible, setModalFiltroVisible] = useState(false); 
     const [modalNotificacaoVisible, setModalNotificacaoVisible] = useState(false);

     const [isEnabled, setIsEnabled] = useState(false);
     const toggleSwitch = () => setIsEnabled(previousState => !previousState);

     const [selected, setSelected] = useState(null);
     const opcoes = ["Novo", "Seminovo", "Antigo"];
     const [selected2, setSelected2] = useState(null);
     const opcoes2 = ["Mais recente", "Maos próximo"];

     const users = [
      {id: 1, nome: "Maria", item: "Casaco de couro", latitude: -23.561684, longitude: -46.656139,},
      {id: 2, nome: "João", item: "Jaqueta jeans", latitude: -23.563210, longitude: -46.654321,},
      {id: 3, nome: "Ana", item: "Casaco de moletom", latitude: -23.565000, longitude: -46.650000,},
     ];

     

    const [user, setUser] = useState(null);
    const [showWelcome, setShowWelcome] = useState(true);

    useEffect(() => {
      async function getUser() {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }

        // Faz o texto sumir após 3 segundos
        setTimeout(() => {
          setShowWelcome(false);
        }, 3000);
      }

      getUser();
    }, []);


  return (
    <View style={styles.container}>

      {showWelcome && user && (
        <Text style={styles.welcome}>Bem-vindo, {user.email}!</Text>
      )}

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


      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
     
        <View style={{ flexDirection: "row", justifyContent: "flex-end", alignItems: "center", paddingHorizontal: 20, marginTop: 20 }}>
            <TouchableOpacity onPress={() => setModalNotificacaoVisible(true)}>
            <Text style={{ fontSize: 18, }}>Notificações</Text>
            </TouchableOpacity>
            <Image source={require('../../../assets/redefinir.png')} style={{ width: 40, height: 40, marginLeft: 5 }}/>
        </View>

        <Modal
                transparent={true}
                animationType="fade"
                visible={modalNotificacaoVisible}
                onRequestClose={() => setModalNotificacaoVisible(false)} 
            >
                <View style={styles.modalBackground}>
                <View style={styles.modalContainer}>
                    <View style={{ width: "100%", alignItems: "flex-start" }}>
                        <Text style={{ fontSize: 25, marginTop: 10, fontWeight: 'bold'}}>Notificações</Text>
                        </View>

                    <View style={{ flexDirection: "row", justifyContent: "flex-end", alignItems: "center", paddingHorizontal: 20, marginTop: 10, marginLeft: 18, }}>
                        <Image source={require('../../../assets/redefinir.png')} style={{ width: 40, height: 40, marginLeft: 5 }}/>
                    
                        <View style={{ width: "100%", alignItems: "flex-start" }}>
                        <Text style={{ fontSize: 18, padding: 20,}}>Chats</Text>
                        </View>
                        
                        
                    </View>

                    <View style={{ flexDirection: "row", justifyContent: "flex-end", alignItems: "center", paddingHorizontal: 20, marginTop: -10, marginLeft: 18, }}>
                        <Image source={require('../../../assets/redefinir.png')} style={{ width: 40, height: 40, marginLeft: 5 }}/>
                    
                        <View style={{ width: "100%", alignItems: "flex-start" }}>
                        <Text style={{ fontSize: 18, padding: 20, marginBottom: 8, }}>Trocas</Text>
                        </View>
                        
                        
                    </View>

                    <Text style={{ fontSize: 25, width: "100%", alignItems: "flex-start", fontWeight: 'bold', marginTop: 20,}}>Status</Text>

                    <View style={{ flexDirection: "row", justifyContent: "flex-end", alignItems: "center", paddingHorizontal: 20, marginTop: 40 }}>
                        <Image source={require('../../../assets/redefinir.png')} style={{ width: 40, height: 40, marginLeft: 5 }}/>
                    
                        <Text style={{ fontSize: 12, textAlign: "center", width: 100,  }}>Seu item (ID) foi enviado</Text>

                        <Text style={{ fontSize: 12, textAlign: "center", width: 100,  }}>30/08/25 às 09h30</Text>
                        
                    </View>

                    <View style={{ flexDirection: "row", justifyContent: "flex-end", alignItems: "center", paddingHorizontal: 20, marginTop: 20 }}>
                        <Image source={require('../../../assets/redefinir.png')} style={{ width: 40, height: 40, marginLeft: 5 }}/>
                    
                        <Text style={{ fontSize: 12, textAlign: "center", width: 100,  }}>Seu item (ID) foi enviado</Text>

                        <Text style={{ fontSize: 12, textAlign: "center", width: 100,  }}>30/08/25 às 18h30</Text>
                        
                    </View>

                    <Text>Ativar Notificações</Text>

                    <View style={{ width: "100%", alignItems: "center", marginTop: 20 }}>

                    
                    <Switch
                        trackColor={{ false: "#767577", true: "#81b0ff" }}
                        thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
                        ios_backgroundColor="#3e3e3e"
                        onValueChange={toggleSwitch}
                        value={isEnabled}
                    />
                    </View>
                    
            
                    <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setModalNotificacaoVisible(false)}
                    >
                    <Text style={{ color: "white", fontWeight: "bold" }}>Fechar</Text>
                    </TouchableOpacity>

                </View>
                </View>
            </Modal>

        <Text style={{ fontSize: 18, padding: 20, fontWeight: "bold", marginBottom: 8 }}>Pesquisar Itens</Text>

        <View style={{ flexDirection: "row", alignItems: "center",}}>
            <TextInput style={styles.nomeProduto} placeholder="Nome ou categoria"/>
            <View style={{ flexDirection: "row", justifyContent: "flex-end", }}>

            <TouchableOpacity onPress={() => setModalFiltroVisible(true)} style={{ marginLeft: 4, backgroundColor: "#ccc", paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8,  }}>
                <Text style={{ textAlign: "center"}}>Filtro</Text>
            </TouchableOpacity>

            </View>
        </View>

        <Modal
            transparent={true}
            visible={modalFiltroVisible}
            onRequestClose={() => setModalFiltroVisible(false)}
            >
            <View style={styles.modalBackground2}>
                <View style={styles.modalContainer2}>

                <Text style={{ marginLeft: 18, fontSize: 25, marginTop: 10, fontWeight: 'bold' }} >Filtros</Text>

                <View style={{  width: "80%", borderBottomColor: '#000', borderBottomWidth: 1, marginVertical: 10}} />

                <Text style={{ marginLeft: 18, marginBottom: 20, }}>Estado do Item</Text>

                {opcoes.map((item, index) => (
                    <TouchableOpacity key={index} onPress={() => setSelected(item)} style={{ flexDirection: "row", alignItems: "center", marginBottom: 10, marginLeft: 18, }}>
                        <View style={{height: 20, width: 20, borderRadius: 10, borderWidth: 2, borderColor: "#000", alignItems: "center", justifyContent: "center", marginRight: 10, }}>
                            {selected === item && (
                            <View style={{ height: 12, width: 12, borderRadius: 6, backgroundColor: "#000", }} /> )}
                        </View>
                        <Text>{item}</Text>
                    </TouchableOpacity>
                ))}

                <View style={{  width: "80%", borderBottomColor: '#000', borderBottomWidth: 1, marginVertical: 10}} />

                <Text style={{ marginLeft: 18, marginBottom: 20, }}>Ordernar por</Text>

                {opcoes2.map((item, index) => (
                    <TouchableOpacity key={index} onPress={() => setSelected2(item)} style={{ flexDirection: "row", alignItems: "center", marginBottom: 10, marginLeft: 18 }}>
                        <View style={{height: 20, width: 20, borderRadius: 10, borderWidth: 2, borderColor: "#000", alignItems: "center", justifyContent: "center", marginRight: 10, }}>
                            {selected2 === item && (
                            <View style={{ height: 12, width: 12, borderRadius: 6, backgroundColor: "#000", }} /> )}
                        </View>
                        <Text>{item}</Text>
                    </TouchableOpacity>
                ))}

                <TouchableOpacity style={styles.closeButton2} onPress={() => setModalFiltroVisible(false)} >
                    <Text style={{  }}>Fechar</Text>
                </TouchableOpacity>
                </View>
                

                
            </View>

            
        </Modal>

        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 20,}}>
            <TextInput style={styles.nomeProduto} placeholder="Localização"/>
            <Text style={{ marginLeft: 2, backgroundColor: "#ccc", paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8,  }}>Buscar</Text>
        </View>

        <Text style={{ fontSize: 18, padding: 20, fontWeight: "bold", marginBottom: 8, marginTop: 50, }}>Casacos encontrados em SP</Text>

        <View style={{ flexDirection: "row", padding: 20 }}>
           
            <Image source={require('../../../assets/redefinir.png')} style={{ width: 150, height: 210, marginRight: 10, }} />

            
            <View style={{ flexDirection: "column", justifyContent: "space-between" }}>
                <Image source={require('../../../assets/redefinir.png')} style={{ width: 150, height: 100, marginBottom: 10 }} />
                <Image source={require('../../../assets/redefinir.png')} style={{ width: 150, height: 100 }} />
            </View>
        </View>

        
        <TouchableOpacity style={{ backgroundColor: "#ccc", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, marginBottom: 8, marginLeft: 4, alignSelf: "flex-start", marginBottom: 20}} onPress={() => navigation.navigate("Chat")}>
          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#000", }}>Solicitar</Text>
        </TouchableOpacity>

        <Text style={{textAlign: 'center', color: "#000", fontSize: 14 }}>Encontre brechós, pontos de reciclagem e pontos de doação próximos de você</Text>

        <TouchableOpacity style={{backgroundColor: "#68afe2ff", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, marginBottom: 8, marginBottom: 20, width: 120, alignSelf: 'center'}} onPress={() => navigation.navigate("Mapscreen")}>
          <Text style={{ color: "#000000ff", fontSize: 16, fontWeight: "bold", textAlign: 'center'}}>Abrir Mapa</Text>
        </TouchableOpacity>




    </ScrollView>
    </View>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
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
  content: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
  },
  nomeProduto: {
    borderWidth: 1,
    borderColor: 'ccc',
    borderRadius: 10,
    padding: 10,
    height: 40,
    width: 300,
    marginLeft: 18,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: 300,
    height: 600,
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    alignItems: "center",
  },
  closeButton: {
    marginTop: 15,
    backgroundColor: "#666",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  modalBackground2: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)", 
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer2: {
    width: 300,
    height: 400,
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
  },
  closeButton2: {
    marginTop: 15,
    backgroundColor: "#666",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 5,
    width: 90,
    alignSelf: "center",
  },
  map: {
    height: 300,
    width: "90%",
    borderRadius: 10,
    marginLeft: 20,
  },
  
});