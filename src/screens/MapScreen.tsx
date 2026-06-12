import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Image,
  Platform,
  Pressable,
  Share,
  StyleSheet,
  Text,
  UIManager,
  View,
  StatusBar,
  type LayoutChangeEvent,
} from 'react-native';
import {IconButton} from '../components/IconButton';
import {PrimaryButton} from '../components/PrimaryButton';
import {locations, locationsById} from '../data/locations';
import {hasFavorite} from '../storage/appStorage';
import {colors, radii, spacing} from '../theme';
import type {FavoriteState, LocationRoute} from '../types';
import {formatCoordinates} from '../utils/format';

type Props = {
  favorites: FavoriteState;
  focusedLocationId?: string | null;
  onOpenLocation: (location: LocationRoute) => void;
  onToggleFavorite: (id: string) => void;
};

type Region = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

type MapRef = {
  animateToRegion?: (region: Region, duration?: number) => void;
};

type NativeMapComponents = {
  MapView: React.ComponentType<any>;
  Marker: React.ComponentType<any>;
  UrlTile?: React.ComponentType<any>;
};

const tileSize = 256;
const fallbackZoom = 4;
const fallbackTileBounds = {
  minX: 7,
  maxX: 10,
  minY: 3,
  maxY: 8,
};
const fallbackTileWidth =
  (fallbackTileBounds.maxX - fallbackTileBounds.minX + 1) * tileSize;
const fallbackTileHeight =
  (fallbackTileBounds.maxY - fallbackTileBounds.minY + 1) * tileSize;
const fallbackTiles = Array.from(
  {
    length:
      (fallbackTileBounds.maxX - fallbackTileBounds.minX + 1) *
      (fallbackTileBounds.maxY - fallbackTileBounds.minY + 1),
  },
  (_, index) => {
    const columnCount = fallbackTileBounds.maxX - fallbackTileBounds.minX + 1;
    const x = fallbackTileBounds.minX + (index % columnCount);
    const y = fallbackTileBounds.minY + Math.floor(index / columnCount);

    return {
      x,
      y,
      uri: `https://tile.openstreetmap.org/${fallbackZoom}/${x}/${y}.png`,
    };
  },
);

const initialRegion: Region = {
  latitude: 50.6,
  longitude: 16.4,
  latitudeDelta: 21,
  longitudeDelta: 38,
};
const minRegionDelta = {
  latitudeDelta: 1.2,
  longitudeDelta: 1.8,
};
const maxRegionDelta = {
  latitudeDelta: 25,
  longitudeDelta: 45,
};

let cachedNativeMaps: NativeMapComponents | null | undefined;

function hasViewConfig(name: string) {
  try {
    return Boolean(UIManager.getViewManagerConfig?.(name));
  } catch {
    return false;
  }
}

function getNativeMaps() {
  if (cachedNativeMaps !== undefined) {
    return cachedNativeMaps;
  }

  if (!hasViewConfig('AIRMap') || !hasViewConfig('AIRMapMarker')) {
    cachedNativeMaps = null;
    return cachedNativeMaps;
  }

  try {
    const maps = require('react-native-maps');
    cachedNativeMaps = {
      MapView: maps.default,
      Marker: maps.Marker,
      UrlTile: hasViewConfig('AIRMapUrlTile') ? maps.UrlTile : undefined,
    };
  } catch {
    cachedNativeMaps = null;
  }

  return cachedNativeMaps;
}

function longitudeToTileX(longitude: number) {
  return ((longitude + 180) / 360) * 2 ** fallbackZoom;
}

function latitudeToTileY(latitude: number) {
  const radians = (latitude * Math.PI) / 180;

  return (
    ((1 - Math.log(Math.tan(radians) + 1 / Math.cos(radians)) / Math.PI) / 2) *
    2 ** fallbackZoom
  );
}

type MapLayout = {
  width: number;
  height: number;
};

type TileFrame = {
  left: number;
  top: number;
  width: number;
  height: number;
  scale: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getZoomedRegion(region: Region, multiplier: number): Region {
  return {
    ...region,
    latitudeDelta: clamp(
      region.latitudeDelta * multiplier,
      minRegionDelta.latitudeDelta,
      maxRegionDelta.latitudeDelta,
    ),
    longitudeDelta: clamp(
      region.longitudeDelta * multiplier,
      minRegionDelta.longitudeDelta,
      maxRegionDelta.longitudeDelta,
    ),
  };
}

function getTileFrame(layout: MapLayout, region: Region): TileFrame {
  const tileAspect = fallbackTileWidth / fallbackTileHeight;
  const layoutAspect = layout.width / layout.height;
  const baseWidth =
    layoutAspect > tileAspect ? layout.width : layout.height * tileAspect;
  const baseScale = baseWidth / fallbackTileWidth;
  const zoomScale = initialRegion.longitudeDelta / region.longitudeDelta;
  const scale = baseScale * zoomScale;
  const centerX =
    (longitudeToTileX(region.longitude) - fallbackTileBounds.minX) * tileSize;
  const centerY =
    (latitudeToTileY(region.latitude) - fallbackTileBounds.minY) * tileSize;

  return {
    width: fallbackTileWidth * scale,
    height: fallbackTileHeight * scale,
    left: layout.width / 2 - centerX * scale,
    top: layout.height / 2 - centerY * scale,
    scale,
  };
}

function markerPosition(location: LocationRoute, frame: TileFrame) {
  const x =
    (longitudeToTileX(location.coordinates.longitude) -
      fallbackTileBounds.minX) *
    tileSize *
    frame.scale;
  const y =
    (latitudeToTileY(location.coordinates.latitude) - fallbackTileBounds.minY) *
    tileSize *
    frame.scale;

  return {
    left: frame.left + x,
    top: frame.top + y,
  };
}

function MapPin({active}: {active?: boolean}) {
  return (
    <View style={[styles.pinWrap, active && styles.pinWrapActive]}>
      <View style={styles.pinHead}>
        <View style={styles.pinDot} />
      </View>
      <View style={styles.pinPoint} />
    </View>
  );
}

export function MapScreen({
  favorites,
  focusedLocationId,
  onOpenLocation,
  onToggleFavorite,
}: Props) {
  const NativeMaps = getNativeMaps();
  const mapRef = useRef<MapRef | null>(null);
  const [selected, setSelected] = useState<LocationRoute | null>(null);
  const [currentRegion, setCurrentRegion] = useState<Region>(initialRegion);
  const [mapLayout, setMapLayout] = useState<MapLayout | null>(null);
  const tileFrame = useMemo(
    () => (mapLayout ? getTileFrame(mapLayout, currentRegion) : null),
    [currentRegion, mapLayout],
  );

  const moveToRegion = useCallback((region: Region) => {
    setCurrentRegion(region);
    mapRef.current?.animateToRegion?.(region, 350);
  }, []);

  const chooseLocation = useCallback(
    (location: LocationRoute) => {
      setSelected(location);
      moveToRegion({
        ...location.coordinates,
        latitudeDelta: 3.8,
        longitudeDelta: 4.8,
      });
    },
    [moveToRegion],
  );

  const zoomIn = useCallback(() => {
    moveToRegion(getZoomedRegion(currentRegion, 0.58));
  }, [currentRegion, moveToRegion]);

  const zoomOut = useCallback(() => {
    moveToRegion(getZoomedRegion(currentRegion, 1.72));
  }, [currentRegion, moveToRegion]);

  const resetMap = useCallback(() => {
    moveToRegion(initialRegion);
  }, [moveToRegion]);

  const handleMapLayout = useCallback((event: LayoutChangeEvent) => {
    const {width, height} = event.nativeEvent.layout;

    setMapLayout(current => {
      if (current?.width === width && current.height === height) {
        return current;
      }

      return {width, height};
    });
  }, []);

  useEffect(() => {
    if (!focusedLocationId) {
      return;
    }

    const location = locationsById[focusedLocationId];

    if (location) {
      chooseLocation(location);
    }
  }, [chooseLocation, focusedLocationId]);

  return (
    <View style={styles.root}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <View style={styles.mapShell} onLayout={handleMapLayout}>
        {NativeMaps ? (
          <NativeMaps.MapView
            ref={mapRef}
            style={styles.map}
            initialRegion={initialRegion}
            loadingEnabled
            mapType={NativeMaps.UrlTile ? 'none' : 'standard'}
            showsCompass={false}
            showsUserLocation={false}
            toolbarEnabled={false}
            onRegionChangeComplete={(region: Region) =>
              setCurrentRegion(region)
            }>
            {NativeMaps.UrlTile ? (
              <NativeMaps.UrlTile
                maximumZ={19}
                tileSize={256}
                urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
            ) : null}
            {locations.map(location => (
              <NativeMaps.Marker
                key={location.id}
                coordinate={location.coordinates}
                onPress={() => chooseLocation(location)}>
                <MapPin active={selected?.id === location.id} />
              </NativeMaps.Marker>
            ))}
          </NativeMaps.MapView>
        ) : (
          <View style={styles.staticMap}>
            {tileFrame ? (
              <View
                style={[
                  styles.tileLayer,
                  {
                    left: tileFrame.left,
                    top: tileFrame.top,
                    width: tileFrame.width,
                    height: tileFrame.height,
                  },
                ]}>
                {fallbackTiles.map(tile => (
                  <Image
                    key={`${tile.x}-${tile.y}`}
                    source={{uri: tile.uri}}
                    style={[
                      styles.tile,
                      {
                        left:
                          (tile.x - fallbackTileBounds.minX) *
                          tileSize *
                          tileFrame.scale,
                        top:
                          (tile.y - fallbackTileBounds.minY) *
                          tileSize *
                          tileFrame.scale,
                        width: tileSize * tileFrame.scale,
                        height: tileSize * tileFrame.scale,
                      },
                    ]}
                  />
                ))}
              </View>
            ) : null}
            {tileFrame
              ? locations.map(location => (
                  <Pressable
                    key={location.id}
                    hitSlop={12}
                    onPress={() => chooseLocation(location)}
                    style={[
                      styles.staticMarker,
                      markerPosition(location, tileFrame),
                    ]}>
                    <MapPin active={selected?.id === location.id} />
                  </Pressable>
                ))
              : null}
          </View>
        )}
      </View>
      <View pointerEvents="none" style={styles.headerOverlay}>
        <Text style={styles.screenTitle}>Map</Text>
      </View>
      <View style={styles.controls}>
        <IconButton
          icon="＋"
          label="Zoom in"
          onPress={zoomIn}
          style={styles.controlButton}
        />
        <IconButton
          icon="−"
          label="Zoom out"
          onPress={zoomOut}
          style={styles.controlButton}
        />
        <IconButton
          icon="◎"
          label="Reset map"
          onPress={resetMap}
          style={styles.controlButton}
        />
      </View>
      {selected ? (
        <View style={styles.panel}>
          <IconButton
            icon="✕"
            label="Close selected location"
            onPress={() => setSelected(null)}
            style={styles.close}
          />
          <View style={styles.imageFrame}>
            <Image
              source={selected.image}
              resizeMode="stretch"
              style={styles.image}
            />
          </View>
          <View style={styles.panelBody}>
            <View style={styles.row}>
              <View style={styles.textColumn}>
                <Text style={styles.title}>{selected.title}</Text>
                <Text style={styles.meta}>{formatCoordinates(selected)}</Text>
              </View>
              <View style={styles.actions}>
                <IconButton
                  icon="🔗"
                  label="Share location"
                  onPress={() =>
                    Share.share({
                      title: selected.title,
                      message: `${selected.title}\n${formatCoordinates(
                        selected,
                      )}\n${selected.summary}`,
                    })
                  }
                />
                <IconButton
                  icon={
                    hasFavorite(favorites, 'location', selected.id)
                      ? '💜'
                      : '🤍'
                  }
                  label="Favorite location"
                  active={hasFavorite(favorites, 'location', selected.id)}
                  onPress={() => onToggleFavorite(selected.id)}
                />
              </View>
            </View>
            <Text style={styles.summary}>{selected.summary}</Text>
            <PrimaryButton
              title="View Location"
              variant="soft"
              onPress={() => onOpenLocation(selected)}
            />
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  mapShell: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    backgroundColor: colors.panel,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  staticMap: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#cfe3eb',
    overflow: 'hidden',
  },
  tileLayer: {
    position: 'absolute',
  },
  tile: {
    position: 'absolute',
  },
  headerOverlay: {
    position: 'absolute',
    left: spacing.pageX,
    right: spacing.pageX,
    top: Platform.OS === 'android' ? 40 : 64,
  },
  screenTitle: {
    color: colors.text,
    fontSize: 42,
    lineHeight: 48,
    fontWeight: '800',
    textShadowColor: 'rgba(0, 0, 0, 0.48)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 8,
  },
  controls: {
    position: 'absolute',
    right: spacing.pageX,
    top: Platform.OS === 'android' ? 108 : 132,
    gap: 10,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(143, 157, 218, 0.28)',
    backgroundColor: 'rgba(17, 24, 60, 0.84)',
    padding: 6,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.24,
    shadowRadius: 16,
    elevation: 12,
  },
  controlButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(37, 47, 99, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(143, 108, 255, 0.38)',
  },
  pinWrap: {
    width: 38,
    height: 48,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  pinWrapActive: {
    transform: [{scale: 1.14}],
  },
  pinHead: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryStrong,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.76)',
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.24,
    shadowRadius: 8,
    elevation: 6,
  },
  pinDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.background,
  },
  pinPoint: {
    width: 0,
    height: 0,
    marginTop: -2,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.primaryStrong,
  },
  staticMarker: {
    position: 'absolute',
    width: 38,
    height: 48,
    marginLeft: -19,
    marginTop: -45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  panel: {
    position: 'absolute',
    left: spacing.pageX,
    right: spacing.pageX,
    bottom: 94 + spacing.navBottom,
    borderRadius: radii.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: 'rgba(27, 36, 81, 0.96)',
  },
  close: {
    position: 'absolute',
    right: 8,
    top: 8,
    zIndex: 2,
    backgroundColor: 'rgba(17, 24, 60, 0.82)',
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 2.3,
    overflow: 'hidden',
    backgroundColor: colors.panel,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  panelBody: {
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
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  summary: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
});
