import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {BottomNav} from '../components/BottomNav';
import {articlesById} from '../data/articles';
import {locationsById} from '../data/locations';
import {
  getFavorites,
  getOnboardingComplete,
  hasFavorite,
  saveFavorites,
  setOnboardingComplete,
  toggleFavoriteState,
} from '../storage/appStorage';
import {colors} from '../theme';
import type {
  ArticleRoute,
  DetailRoute,
  FavoriteKind,
  FavoriteState,
  LocationRoute,
  TabKey,
} from '../types';
import {ArticleDetailScreen} from '../screens/ArticleDetailScreen';
import {ArticlesScreen} from '../screens/ArticlesScreen';
import {FactsScreen} from '../screens/FactsScreen';
import {FavoritesScreen} from '../screens/FavoritesScreen';
import {LocationDetailScreen} from '../screens/LocationDetailScreen';
import {LocationsScreen} from '../screens/LocationsScreen';
import {MapScreen} from '../screens/MapScreen';
import {OnboardingScreen} from '../screens/OnboardingScreen';
import {QuizScreen} from '../screens/QuizScreen';
import {SplashScreen} from '../screens/SplashScreen';

type Phase = 'splash' | 'onboarding' | 'main';

const defaultFavorites: FavoriteState = {
  articles: [],
  locations: [],
};

export function AppNavigator() {
  const [phase, setPhase] = useState<Phase>('splash');
  const [bootReady, setBootReady] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteState>(defaultFavorites);
  const [activeTab, setActiveTab] = useState<TabKey>('locations');
  const [detail, setDetail] = useState<DetailRoute | null>(null);
  const [mapFocusId, setMapFocusId] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function boot() {
      const [storedOnboarding, storedFavorites] = await Promise.all([
        getOnboardingComplete(),
        getFavorites(),
      ]);

      if (!mounted) {
        return;
      }

      setOnboardingDone(storedOnboarding);
      setFavorites(storedFavorites);
      setBootReady(true);
    }

    boot();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!splashDone || !bootReady) {
      return;
    }

    setPhase(onboardingDone ? 'main' : 'onboarding');
  }, [bootReady, onboardingDone, splashDone]);

  const toggleFavorite = useCallback((kind: FavoriteKind, id: string) => {
    setFavorites(current => {
      const next = toggleFavoriteState(current, kind, id);
      saveFavorites(next);
      return next;
    });
  }, []);

  const finishOnboarding = useCallback(async () => {
    await setOnboardingComplete();
    setOnboardingDone(true);
    setPhase('main');
  }, []);

  const openTab = useCallback((tab: TabKey) => {
    setActiveTab(tab);
    setDetail(null);
    setMapFocusId(null);
  }, []);

  const openArticle = useCallback((article: ArticleRoute) => {
    setActiveTab('articles');
    setDetail({type: 'article', id: article.id});
  }, []);

  const openLocation = useCallback((location: LocationRoute) => {
    setActiveTab('locations');
    setDetail({type: 'location', id: location.id});
  }, []);

  const openLocationOnMap = useCallback((location: LocationRoute) => {
    setMapFocusId(location.id);
    setActiveTab('map');
    setDetail(null);
  }, []);

  const detailScreen = useMemo(() => {
    if (!detail) {
      return null;
    }

    if (detail.type === 'article') {
      const article = articlesById[detail.id];

      if (!article) {
        return null;
      }

      return (
        <ArticleDetailScreen
          article={article}
          favorite={hasFavorite(favorites, 'article', article.id)}
          onBack={() => setDetail(null)}
          onToggleFavorite={() => toggleFavorite('article', article.id)}
        />
      );
    }

    const location = locationsById[detail.id];

    if (!location) {
      return null;
    }

    return (
      <LocationDetailScreen
        location={location}
        favorite={hasFavorite(favorites, 'location', location.id)}
        onBack={() => setDetail(null)}
        onOpenMap={() => openLocationOnMap(location)}
        onToggleFavorite={() => toggleFavorite('location', location.id)}
      />
    );
  }, [detail, favorites, openLocationOnMap, toggleFavorite]);

  if (phase === 'splash') {
    return <SplashScreen onDone={() => setSplashDone(true)} />;
  }

  if (phase === 'onboarding') {
    return <OnboardingScreen onComplete={finishOnboarding} />;
  }

  return (
    <View style={styles.root}>
      {detailScreen || (
        <>
          {activeTab === 'locations' ? (
            <LocationsScreen
              favorites={favorites}
              onOpenLocation={openLocation}
              onToggleFavorite={id => toggleFavorite('location', id)}
            />
          ) : null}
          {activeTab === 'articles' ? (
            <ArticlesScreen
              favorites={favorites}
              onOpenArticle={openArticle}
              onToggleFavorite={id => toggleFavorite('article', id)}
            />
          ) : null}
          {activeTab === 'map' ? (
            <MapScreen
              favorites={favorites}
              focusedLocationId={mapFocusId}
              onOpenLocation={openLocation}
              onToggleFavorite={id => toggleFavorite('location', id)}
            />
          ) : null}
          {activeTab === 'quiz' ? <QuizScreen /> : null}
          {activeTab === 'facts' ? <FactsScreen /> : null}
          {activeTab === 'favorites' ? (
            <FavoritesScreen
              favorites={favorites}
              onOpenArticle={openArticle}
              onOpenLocation={openLocation}
              onToggleArticle={id => toggleFavorite('article', id)}
              onToggleLocation={id => toggleFavorite('location', id)}
              onTabPress={openTab}
            />
          ) : null}
        </>
      )}
      <BottomNav activeTab={activeTab} onTabPress={openTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
