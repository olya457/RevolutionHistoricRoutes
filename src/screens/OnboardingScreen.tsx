import React, {useState} from 'react';
import {ImageBackground, StatusBar, StyleSheet, Text, View} from 'react-native';
import {onboardingSlides} from '../data/onboarding';
import {colors, radii} from '../theme';
import {PrimaryButton} from '../components/PrimaryButton';

type Props = {
  onComplete: () => void;
};

export function OnboardingScreen({onComplete}: Props) {
  const [index, setIndex] = useState(0);
  const slide = onboardingSlides[index];
  const last = index === onboardingSlides.length - 1;

  function next() {
    if (last) {
      onComplete();
      return;
    }

    setIndex(value => value + 1);
  }

  return (
    <ImageBackground
      source={slide.image}
      resizeMode="stretch"
      style={styles.root}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <View style={styles.shade} />
      <View style={styles.content}>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.text}>{slide.text}</Text>
        <View style={styles.progress}>
          {onboardingSlides.map((item, slideIndex) => (
            <View
              key={item.id}
              style={[
                styles.progressItem,
                slideIndex <= index && styles.progressActive,
              ]}
            />
          ))}
        </View>
        <PrimaryButton
          title={last ? 'Start Exploring' : 'Continue'}
          onPress={next}
          style={styles.button}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'flex-end',
  },
  shade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2, 4, 19, 0.26)',
  },
  content: {
    paddingHorizontal: 28,
    paddingBottom: 28,
    gap: 18,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    lineHeight: 31,
    fontWeight: '800',
  },
  text: {
    color: '#d6d7ef',
    fontSize: 16,
    lineHeight: 25,
    maxWidth: 360,
  },
  progress: {
    height: 5,
    flexDirection: 'row',
    gap: 6,
  },
  progressItem: {
    flex: 1,
    borderRadius: radii.sm,
    backgroundColor: 'rgba(155, 164, 207, 0.25)',
  },
  progressActive: {
    backgroundColor: colors.primary,
  },
  button: {
    marginTop: 4,
  },
});
