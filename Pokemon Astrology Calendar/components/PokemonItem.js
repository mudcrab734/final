import React from 'react';
import { View, Text } from 'react-native';

import styles from '../styles';

export default function PokemonItem({ pokemon }) {
  return (
    <View style={styles.pokemonCard}>
      <Text style={styles.pokemonID}>
        ID: {pokemon.id}
      </Text>

      <Text style={styles.pokemonName}>
        {pokemon.name.charAt(0).toUpperCase() +
          pokemon.name.slice(1)}
      </Text>

      <View style={styles.typeContainer}>
        <Text style={styles.typeText}>
          Type One: {pokemon.typeOne}
        </Text>

        <Text style={styles.typeText}>
          Type Two: {pokemon.typeTwo}
        </Text>
      </View>
    </View>
  );
}
