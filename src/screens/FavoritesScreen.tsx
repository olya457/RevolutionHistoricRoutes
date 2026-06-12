import React, {useMemo, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  ArticleCard,
  EmptyState,
  LocationCard,
  SegmentedControl,
} from '../components/Cards';
import {Screen} from '../components/Screen';
import {articlesById} from '../data/articles';
import {images} from '../data/assets';
import {locationsById} from '../data/locations';
import {hasFavorite} from '../storage/appStorage';
import type {
  ArticleRoute,
  FavoriteState,
  LocationRoute,
  TabKey,
} from '../types';

type FavoriteTab = 'articles' | 'locations';

type Props = {
  favorites: FavoriteState;
  onOpenArticle: (article: ArticleRoute) => void;
  onOpenLocation: (location: LocationRoute) => void;
  onToggleArticle: (id: string) => void;
  onToggleLocation: (id: string) => void;
  onTabPress: (tab: TabKey) => void;
};

export function FavoritesScreen({
  favorites,
  onOpenArticle,
  onOpenLocation,
  onToggleArticle,
  onToggleLocation,
  onTabPress,
}: Props) {
  const [tab, setTab] = useState<FavoriteTab>('articles');

  const favoriteArticles = useMemo(
    () =>
      favorites.articles
        .map(id => articlesById[id])
        .filter((item): item is ArticleRoute => Boolean(item)),
    [favorites.articles],
  );

  const favoriteLocations = useMemo(
    () =>
      favorites.locations
        .map(id => locationsById[id])
        .filter((item): item is LocationRoute => Boolean(item)),
    [favorites.locations],
  );

  const emptyArticles = favoriteArticles.length === 0;
  const emptyLocations = favoriteLocations.length === 0;

  return (
    <Screen title="Favorites">
      <SegmentedControl
        value={tab}
        onChange={setTab}
        options={[
          {label: 'Articles', value: 'articles'},
          {label: 'Locations', value: 'locations'},
        ]}
      />
      {tab === 'articles' ? (
        emptyArticles ? (
          <EmptyState
            image={images.favoritesEmptyArticles}
            title="No Favorites Yet"
            text="Save articles to access them later."
            buttonTitle="Explore"
            onPress={() => onTabPress('articles')}
          />
        ) : (
          <View style={styles.list}>
            {favoriteArticles.map(article => (
              <ArticleCard
                key={article.id}
                article={article}
                onOpen={() => onOpenArticle(article)}
                onRemove={() => onToggleArticle(article.id)}
                actions={{
                  favorite: hasFavorite(favorites, 'article', article.id),
                  onFavorite: () => onToggleArticle(article.id),
                }}
              />
            ))}
          </View>
        )
      ) : emptyLocations ? (
        <EmptyState
          image={images.favoritesEmptyLocations}
          title="No Favorites Yet"
          text="Save locations to access them later."
          buttonTitle="Explore"
          onPress={() => onTabPress('locations')}
        />
      ) : (
        <View style={styles.list}>
          {favoriteLocations.map(location => (
            <LocationCard
              key={location.id}
              location={location}
              onOpen={() => onOpenLocation(location)}
              onRemove={() => onToggleLocation(location.id)}
              actions={{
                favorite: hasFavorite(favorites, 'location', location.id),
                onFavorite: () => onToggleLocation(location.id),
              }}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: 0,
  },
});
