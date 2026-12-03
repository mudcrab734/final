import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator
} from 'react-native';

import PokemonItem from './components/PokemonItem';
import styles from './styles';

export default function App() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
    try {
      // Get the full list of Pokemon
      const response = await fetch(
        'https://pokeapi.co/api/v2/pokemon?limit=2000'
      );

      const data = await response.json();

      // Fetch the details for every Pokemon
      const pokemonDetails = await Promise.all(
        data.results.map(async (item) => {
          const pokemonResponse = await fetch(item.url);
          const pokemonData = await pokemonResponse.json();

          return {
            id: pokemonData.id,
            name: pokemonData.name,
            typeOne: pokemonData.types[0]?.type.name || 'None',
            typeTwo: pokemonData.types[1]?.type.name || 'None'
          };
        })
      );

      // Sort by Pokemon ID
      pokemonDetails.sort((a, b) => a.id - b.id);

      setPokemon(pokemonDetails);
    } catch (error) {
      console.log('Error fetching Pokemon:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pokemon Database</Text>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#e63946" />
          <Text style={styles.loadingText}>
            Loading Pokemon...
          </Text>
        </View>
      ) : (
        <FlatList
          data={pokemon}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PokemonItem pokemon={item} />
          )}
        />
      )}
    </View>
  );
}
