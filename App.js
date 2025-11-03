import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Modal } from 'react-native';
import MapView, { Marker } from "react-native-maps";


import Login from './src/screens/loginCadastro/login';
import RedefinirSenha from './src/screens/loginCadastro/redefinirSenha'
import { StackScreen } from 'react-native-screens';
import Home from './src/screens/Inicial/home'
import Publicacoes from './src/screens/Funcoes/publicacoes';
import Publicar from './src/screens/Inicial/publicar'
import Chat from './src/screens/Chat/chat'
import Pedidos from './src/screens/Pedidos/pedidos'
import Mapscreen from './src/screens/Inicial/mapscreen'

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="RedefinirSenha" component={RedefinirSenha} />
        <Stack.Screen name= "Publicacoes" component={Publicacoes} />
        <Stack.Screen name= "Publicar" component={Publicar} />
        <Stack.Screen name= "Home" component={Home} />
        <Stack.Screen name= "Chat" component={Chat} />
        <Stack.Screen name= "Pedidos" component={Pedidos} />
        <Stack.Screen name= "Mapscreen" component={Mapscreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
