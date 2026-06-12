import React from 'react';
import {Image, Share, StyleSheet, Text, View} from 'react-native';
import {IconButton} from '../components/IconButton';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {colors, radii} from '../theme';
import type {LocationRoute} from '../types';
import {formatCoordinates} from '../utils/format';

type Props = {
  location: LocationRoute;
  favorite: boolean;
  onBack: () => void;
  onOpenMap: () => void;
  onToggleFavorite: () => void;
};

export function LocationDetailScreen({
  location,
  favorite,
  onBack,
  onOpenMap,
  onToggleFavorite,
}: Props) {
  function share() {
    Share.share({
      title: location.title,
      message: `${location.title}\n${formatCoordinates(location)}\n${
        location.summary
      }`,
    });
  }

  return (
    <Screen
      onBack={onBack}
      backTitle="Back"
      actions={
        <>
          <IconButton icon="🔗" label="Share location" onPress={share} />
          <IconButton
            icon={favorite ? '💜' : '🤍'}
            label="Favorite location"
            active={favorite}
            onPress={onToggleFavorite}
          />
        </>
      }>
      <View style={styles.imageFrame}>
        <Image
          source={location.image}
          resizeMode="stretch"
          style={styles.image}
        />
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>{location.title}</Text>
        <Text style={styles.meta}>{formatCoordinates(location)}</Text>
        <Text style={styles.summary}>{location.summary}</Text>
        {location.description.map(paragraph => (
          <Text key={paragraph} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
        <PrimaryButton title="Open Map" onPress={onOpenMap} variant="outline" />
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
    paddingTop: 20,
    gap: 13,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    lineHeight: 31,
    fontWeight: '800',
  },
  meta: {
    color: colors.borderActive,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },
  summary: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 23,
  },
  paragraph: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 24,
  },
});
