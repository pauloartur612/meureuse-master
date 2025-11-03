import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export default function Home({ navigation }) {
  const [location, setLocation] = useState(null);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('brechó'); // palavra inicial

  const meusLugares = [
    {
      id: 1,
      nome: 'Brechó Sustenta',
      descricao: 'Loja de roupas reutilizáveis',
      latitude: -23.5645,
      longitude: -46.6538,
    },
    {
      id: 2,
      nome: 'Ecoponto Jardim das Flores',
      descricao: 'Ponto de descarte de eletrônicos e óleo de cozinha',
      latitude: -23.5668,
      longitude: -46.649,
    },
    {
      id: 3,
      nome: 'Troca Verde',
      descricao: 'Espaço de troca de livros e brinquedos',
      latitude: -23.5612,
      longitude: -46.6505,
    },
  ];

  // 🔎 Função para buscar lugares de acordo com o tipo selecionado
  const buscarLugares = async (tipo, latitude, longitude) => {
    try {
      setLoading(true);
      setKeyword(tipo);

      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${latitude},${longitude}&radius=5000&keyword=${encodeURIComponent(tipo)}&key=AIzaSyBGIrkq3wqzZ9Z1IvFVMqZHcXBzq2PmcjY`
      );

      const results = response.data.results;
      setPlaces(results);

      // Salva no cache local
      await AsyncStorage.setItem('placesCache', JSON.stringify(results));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem('user', JSON.stringify({ nome: 'Paulo' }));

        // Pede permissão de localização
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          alert('Permissão de localização negada');
          return;
        }

        // Pega localização atual
        const loc = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = loc.coords;
        setLocation({ latitude, longitude });

        // Busca inicial (brechó)
        await buscarLugares('brechó', latitude, longitude);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="green" />
        <Text>Carregando mapa...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 🔘 Botões de seleção de tipo de lugar */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={() => buscarLugares('brechó', location.latitude, location.longitude)} style={styles.button}>
          <Text style={styles.buttonText}>Brechó</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => buscarLugares('ponto de reciclagem', location.latitude, location.longitude)} style={styles.button}>
          <Text style={styles.buttonText}>Reciclagem</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => buscarLugares('doação de roupas', location.latitude, location.longitude)} style={styles.button}>
          <Text style={styles.buttonText}>Doação</Text>
        </TouchableOpacity>

      </View>

      {/* 🗺️ Mapa */}
      {location ? (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.03,
            longitudeDelta: 0.03,
          }}
        >
          {/* 📍 Marcador do usuário */}
          <Marker coordinate={location} title="Você está aqui" pinColor="green" />

          {/* 📍 Lugares fixos (exemplo) */}
          {meusLugares.map((lugar) => (
            <Marker
              key={lugar.id}
              coordinate={{ latitude: lugar.latitude, longitude: lugar.longitude }}
              title={lugar.nome}
              description={lugar.descricao}
              pinColor="orange"
            />
          ))}

          {/* 📍 Lugares da API */}
          {places.map((place, index) => (
            <Marker
              key={index}
              coordinate={{
                latitude: place.geometry.location.lat,
                longitude: place.geometry.location.lng,
              }}
              title={place.name}
              description={place.vicinity}
              pinColor="blue"
            />
          ))}
        </MapView>
      ) : (
        <Text>Localização não encontrada</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    paddingVertical: 8,
  },
  button: {
    backgroundColor: '#0077cc',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});