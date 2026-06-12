import React from 'react';
import {StyleSheet, View} from 'react-native';
import {LocationCard} from '../components/Cards';
import {Screen} from '../components/Screen';
import {locations} from '../data/locations';
import {hasFavorite} from '../storage/appStorage';
import type {FavoriteState, LocationRoute} from '../types';

type Props = {
  favorites: FavoriteState;
  onOpenLocation: (location: LocationRoute) => void;
  onToggleFavorite: (id: string) => void;
};

export function LocationsScreen({
  favorites,
  onOpenLocation,
  onToggleFavorite,
}: Props) {
  return (
    <Screen title="Locations">
      <View style={styles.list}>
        {locations.map(location => (
          <LocationCard
            key={location.id}
            location={location}
            onOpen={() => onOpenLocation(location)}
            actions={{
              favorite: hasFavorite(favorites, 'location', location.id),
              onFavorite: () => onToggleFavorite(location.id),
            }}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: 4,
  },
});
