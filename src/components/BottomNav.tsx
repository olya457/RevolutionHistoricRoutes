import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, spacing} from '../theme';
import type {TabKey} from '../types';

type Props = {
  activeTab: TabKey;
  onTabPress: (tab: TabKey) => void;
};

const tabs: {key: TabKey; icon: string; label: string}[] = [
  {key: 'locations', icon: '📍', label: 'Locations'},
  {key: 'articles', icon: '📖', label: 'Articles'},
  {key: 'map', icon: '🗺️', label: 'Map'},
  {key: 'quiz', icon: '❔', label: 'Quiz'},
  {key: 'facts', icon: '💡', label: 'Facts'},
  {key: 'favorites', icon: '💜', label: 'Favorites'},
];

export function BottomNav({activeTab, onTabPress}: Props) {
  return (
    <View pointerEvents="box-none" style={styles.wrap}>
      <View style={styles.bar}>
        {tabs.map(tab => {
          const active = tab.key === activeTab;
          return (
            <Pressable
              key={tab.key}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{selected: active}}
              onPress={() => onTabPress(tab.key)}
              style={({pressed}) => [styles.item, pressed && styles.pressed]}>
              <View style={[styles.iconWrap, active && styles.iconActive]}>
                <Text style={styles.icon}>{tab.icon}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: spacing.navBottom,
  },
  bar: {
    height: 62,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(143, 157, 218, 0.22)',
    backgroundColor: 'rgba(29, 38, 82, 0.96)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 12,
  },
  item: {
    flex: 1,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActive: {
    backgroundColor: 'rgba(107, 103, 255, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(143, 108, 255, 0.72)',
  },
  icon: {
    fontSize: 20,
    lineHeight: 24,
  },
  pressed: {
    opacity: 0.75,
  },
});
