import React from 'react';
import {
  Image,
  Pressable,
  Share,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ImageSourcePropType,
} from 'react-native';
import {colors, radii} from '../theme';
import type {ArticleRoute, LocationRoute} from '../types';
import {formatCoordinates} from '../utils/format';
import {IconButton} from './IconButton';
import {PrimaryButton} from './PrimaryButton';

type CardActions = {
  favorite: boolean;
  onFavorite: () => void;
};

type LocationProps = {
  location: LocationRoute;
  actions: CardActions;
  onOpen: () => void;
  onRemove?: () => void;
};

type ArticleProps = {
  article: ArticleRoute;
  actions: CardActions;
  onOpen: () => void;
  onRemove?: () => void;
};

export function LocationCard({
  location,
  actions,
  onOpen,
  onRemove,
}: LocationProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageFrame}>
        <Image
          source={location.image}
          style={styles.image}
          resizeMode="stretch"
        />
      </View>
      {onRemove ? (
        <IconButton
          icon="✕"
          label="Remove"
          onPress={onRemove}
          style={styles.removeButton}
        />
      ) : null}
      <View style={styles.body}>
        <View style={styles.row}>
          <View style={styles.textColumn}>
            <Text style={styles.title}>{location.title}</Text>
            <Text style={styles.meta}>{formatCoordinates(location)}</Text>
          </View>
          <View style={styles.actions}>
            <IconButton
              icon="🔗"
              label="Share location"
              onPress={() => shareLocation(location)}
            />
            <IconButton
              icon={actions.favorite ? '💜' : '🤍'}
              label="Favorite location"
              active={actions.favorite}
              onPress={actions.onFavorite}
            />
          </View>
        </View>
        <Text style={styles.summary}>{location.summary}</Text>
        <PrimaryButton title="View Location" onPress={onOpen} variant="soft" />
      </View>
    </View>
  );
}

export function ArticleCard({
  article,
  actions,
  onOpen,
  onRemove,
}: ArticleProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageFrame}>
        <Image
          source={article.image}
          style={styles.image}
          resizeMode="stretch"
        />
      </View>
      {onRemove ? (
        <IconButton
          icon="✕"
          label="Remove"
          onPress={onRemove}
          style={styles.removeButton}
        />
      ) : null}
      <View style={styles.body}>
        <Text style={styles.meta}>{article.year}</Text>
        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.summary}>{article.summary}</Text>
        <View style={styles.articleBottom}>
          <PrimaryButton
            title="Read"
            onPress={onOpen}
            style={styles.readButton}
          />
          <IconButton
            icon="🔗"
            label="Share article"
            onPress={() => shareArticle(article)}
          />
          <IconButton
            icon={actions.favorite ? '💜' : '🤍'}
            label="Favorite article"
            active={actions.favorite}
            onPress={actions.onFavorite}
          />
        </View>
      </View>
    </View>
  );
}

export function EmptyState({
  image,
  title,
  text,
  buttonTitle,
  onPress,
}: {
  image: ImageSourcePropType;
  title: string;
  text: string;
  buttonTitle: string;
  onPress: () => void;
}) {
  const {height, width} = useWindowDimensions();
  const compact = height < 760 || width < 370;

  return (
    <View style={[styles.empty, compact && styles.emptyCompact]}>
      <Image
        source={image}
        style={[styles.emptyImage, compact && styles.emptyImageCompact]}
        resizeMode="cover"
      />
      <Text style={[styles.emptyTitle, compact && styles.emptyTitleCompact]}>
        {title}
      </Text>
      <Text style={[styles.emptyText, compact && styles.emptyTextCompact]}>
        {text}
      </Text>
      <PrimaryButton
        title={buttonTitle}
        onPress={onPress}
        style={styles.emptyButton}
      />
    </View>
  );
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: {label: string; value: T}[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.segmented}>
      {options.map(option => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[styles.segment, active && styles.segmentActive]}>
            <Text
              style={[styles.segmentText, active && styles.segmentTextActive]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function shareLocation(location: LocationRoute) {
  Share.share({
    title: location.title,
    message: `${location.title}\n${formatCoordinates(location)}\n${
      location.summary
    }`,
  });
}

function shareArticle(article: ArticleRoute) {
  Share.share({
    title: article.title,
    message: `${article.title} (${article.year})\n${article.summary}`,
  });
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    overflow: 'hidden',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.panelSoft,
    marginBottom: 18,
  },
  imageFrame: {
    width: '100%',
    alignSelf: 'stretch',
    aspectRatio: 1.82,
    overflow: 'hidden',
    backgroundColor: colors.panel,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(17, 24, 60, 0.82)',
  },
  body: {
    padding: 14,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  textColumn: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '700',
  },
  meta: {
    color: colors.borderActive,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '700',
    letterSpacing: 0,
  },
  summary: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  articleBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  readButton: {
    flex: 1,
  },
  empty: {
    minHeight: 470,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingBottom: 18,
  },
  emptyCompact: {
    minHeight: 360,
    gap: 12,
    paddingTop: 18,
    paddingBottom: 8,
  },
  emptyImage: {
    width: '70%',
    maxWidth: 240,
    aspectRatio: 1,
    borderRadius: radii.md,
    backgroundColor: colors.panel,
  },
  emptyImageCompact: {
    width: '58%',
    maxWidth: 190,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '800',
    textAlign: 'center',
  },
  emptyTitleCompact: {
    fontSize: 19,
    lineHeight: 24,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  emptyTextCompact: {
    fontSize: 14,
    lineHeight: 20,
  },
  emptyButton: {
    minWidth: 88,
    minHeight: 44,
  },
  segmented: {
    height: 44,
    borderRadius: radii.sm,
    backgroundColor: colors.panelSoft,
    flexDirection: 'row',
    padding: 3,
    marginBottom: 22,
  },
  segment: {
    flex: 1,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentActive: {
    backgroundColor: colors.panelStrong,
  },
  segmentText: {
    color: colors.textDim,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '700',
  },
  segmentTextActive: {
    color: colors.text,
  },
});
