import React from 'react';
import {StyleSheet, View} from 'react-native';
import {ArticleCard} from '../components/Cards';
import {Screen} from '../components/Screen';
import {articles} from '../data/articles';
import {hasFavorite} from '../storage/appStorage';
import type {ArticleRoute, FavoriteState} from '../types';

type Props = {
  favorites: FavoriteState;
  onOpenArticle: (article: ArticleRoute) => void;
  onToggleFavorite: (id: string) => void;
};

export function ArticlesScreen({
  favorites,
  onOpenArticle,
  onToggleFavorite,
}: Props) {
  return (
    <Screen title="Articles">
      <View style={styles.list}>
        {articles.map(article => (
          <ArticleCard
            key={article.id}
            article={article}
            onOpen={() => onOpenArticle(article)}
            actions={{
              favorite: hasFavorite(favorites, 'article', article.id),
              onFavorite: () => onToggleFavorite(article.id),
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
