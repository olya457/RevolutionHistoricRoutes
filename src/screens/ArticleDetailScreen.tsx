import React from 'react';
import {Image, Share, StyleSheet, Text, View} from 'react-native';
import {IconButton} from '../components/IconButton';
import {Screen} from '../components/Screen';
import {colors, radii} from '../theme';
import type {ArticleRoute} from '../types';

type Props = {
  article: ArticleRoute;
  favorite: boolean;
  onBack: () => void;
  onToggleFavorite: () => void;
};

export function ArticleDetailScreen({
  article,
  favorite,
  onBack,
  onToggleFavorite,
}: Props) {
  function share() {
    Share.share({
      title: article.title,
      message: `${article.title} (${article.year})\n${article.summary}`,
    });
  }

  return (
    <Screen
      onBack={onBack}
      backTitle="Back"
      actions={
        <>
          <IconButton icon="🔗" label="Share article" onPress={share} />
          <IconButton
            icon={favorite ? '💜' : '🤍'}
            label="Favorite article"
            active={favorite}
            onPress={onToggleFavorite}
          />
        </>
      }>
      <View style={styles.imageFrame}>
        <Image
          source={article.image}
          resizeMode="stretch"
          style={styles.image}
        />
      </View>
      <View style={styles.body}>
        <Text style={styles.meta}>{article.year}</Text>
        <Text style={styles.title}>{article.title}</Text>
        {article.body.map(paragraph => (
          <Text key={paragraph} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  imageFrame: {
    width: '100%',
    aspectRatio: 1.82,
    borderRadius: radii.md,
    overflow: 'hidden',
    backgroundColor: colors.panel,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  body: {
    paddingTop: 18,
    gap: 14,
  },
  meta: {
    color: colors.borderActive,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },
  title: {
    color: colors.text,
    fontSize: 24,
    lineHeight: 31,
    fontWeight: '800',
  },
  paragraph: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 24,
  },
});
