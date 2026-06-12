import React from 'react';
import {Share, StyleSheet, Text, View} from 'react-native';
import {IconButton} from '../components/IconButton';
import {Screen} from '../components/Screen';
import {facts} from '../data/facts';
import {colors, radii} from '../theme';

export function FactsScreen() {
  return (
    <Screen title="Facts">
      <View style={styles.list}>
        {facts.map((fact, index) => (
          <View key={`${index}-${fact}`} style={styles.card}>
            <Text style={styles.fact}>{fact}</Text>
            <IconButton
              icon="🔗"
              label="Share fact"
              onPress={() => Share.share({message: fact})}
              style={styles.share}
            />
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: 4,
  },
  card: {
    minHeight: 82,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.panelSoft,
    paddingVertical: 16,
    paddingLeft: 16,
    paddingRight: 56,
    justifyContent: 'center',
    marginBottom: 13,
  },
  fact: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 23,
  },
  share: {
    position: 'absolute',
    right: 10,
    top: 14,
  },
});
