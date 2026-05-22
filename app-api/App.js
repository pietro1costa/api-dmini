import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView } from 'react-native';

export default function App() {
  // Guarda apenas os dados do personagem atual
  const [character, setCharacter] = useState(null);

  // Função direta para buscar o personagem na API
  const fetchCharacter = async () => {
    // Gera um ID aleatório entre 1 e 826
    const randomId = Math.floor(Math.random() * 826) + 1;
    
    try {
      const response = await fetch(`https://rickandmortyapi.com/api/character/${randomId}`);
      const data = await response.json();
      setCharacter(data); // Salva o personagem no estado
    } catch (error) {
      console.log("Erro ao buscar dados:", error);
    }
  };

  // Busca um personagem assim que o app abre
  useEffect(() => {
    fetchCharacter();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>APIDOMINI RICK AND MORTY</Text>

      {character && (
        <View style={styles.card}>
          <Image source={{ uri: character.image }} style={styles.image} />
          
          <Text style={styles.name}>{character.name}</Text>
          <Text style={styles.info}>Espécie: {character.species}</Text>
          
          {/* Tradução direta usando operador ternário simples */}
          <Text style={styles.info}>
            Status:{' '}
            <Text style={character.status === 'Alive' ? styles.vivo : styles.morto}>
              {character.status === 'Alive' ? 'TA VIVO POR ENQUANTO' : 'VIROU OFERENDA'}
            </Text>
          </Text>
        </View>
      )}

      <TouchableOpacity style={styles.button} onPress={fetchCharacter}>
        <Text style={styles.buttonText}>PERSONAGEM ALEATÓRIO</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // Fundo preto puro
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 40,
  },
  title: {
    color: '#00ff00', // Verde limão
    fontSize: 22,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#111', // Fundo do card cinza escuro
    borderWidth: 2,
    borderColor: '#00ff00', // Borda verde
    borderRadius: 10,
    padding: 20,
    width: '85%',
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  name: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  info: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 5,
  },
  vivo: {
    color: '#00ff00',
    fontWeight: 'bold',
  },
  morto: {
    color: '#ff0000',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#00ff00', // Botão verde
    padding: 15,
    borderRadius: 8,
    width: '85%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});