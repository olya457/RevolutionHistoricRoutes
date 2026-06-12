import {NativeModules, TurboModuleRegistry} from 'react-native';
import type {FavoriteKind, FavoriteState} from '../types';

const ONBOARDING_KEY = 'revolutionHistoricRoutes:onboardingComplete';
const FAVORITES_KEY = 'revolutionHistoricRoutes:favorites';
const nativeStorageNames = [
  'PlatformLocalStorage',
  'RNC_AsyncSQLiteDBStorage',
  'RNCAsyncStorage',
  'AsyncSQLiteDBStorage',
  'AsyncLocalStorage',
];

const emptyFavorites: FavoriteState = {
  articles: [],
  locations: [],
};

type StorageAdapter = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};

const memoryStore: Record<string, string> = {};
let cachedStorage: StorageAdapter | undefined;

function hasNativeStorage() {
  return nativeStorageNames.some(name => {
    try {
      return (
        NativeModules[name] ||
        (TurboModuleRegistry ? TurboModuleRegistry.get(name) : null)
      );
    } catch {
      return false;
    }
  });
}

function getStorage() {
  if (cachedStorage) {
    return cachedStorage;
  }

  if (hasNativeStorage()) {
    try {
      const storageModule = require('@react-native-async-storage/async-storage');
      const nativeStorage = (storageModule.default ??
        storageModule) as Partial<StorageAdapter>;

      if (nativeStorage?.getItem && nativeStorage?.setItem) {
        cachedStorage = nativeStorage as StorageAdapter;
        return cachedStorage;
      }
    } catch {
      cachedStorage = undefined;
    }
  }

  cachedStorage = {
    async getItem(key) {
      return memoryStore[key] ?? null;
    },
    async setItem(key, value) {
      memoryStore[key] = value;
    },
  };

  return cachedStorage;
}

export async function getOnboardingComplete() {
  const value = await getStorage().getItem(ONBOARDING_KEY);
  return value === 'true';
}

export async function setOnboardingComplete() {
  await getStorage().setItem(ONBOARDING_KEY, 'true');
}

export async function getFavorites(): Promise<FavoriteState> {
  const value = await getStorage().getItem(FAVORITES_KEY);

  if (!value) {
    return emptyFavorites;
  }

  try {
    const parsed = JSON.parse(value) as FavoriteState;
    return {
      articles: Array.isArray(parsed.articles) ? parsed.articles : [],
      locations: Array.isArray(parsed.locations) ? parsed.locations : [],
    };
  } catch {
    return emptyFavorites;
  }
}

export async function saveFavorites(favorites: FavoriteState) {
  await getStorage().setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function hasFavorite(
  favorites: FavoriteState,
  kind: FavoriteKind,
  id: string,
) {
  const collection =
    kind === 'article' ? favorites.articles : favorites.locations;
  return collection.includes(id);
}

export function toggleFavoriteState(
  favorites: FavoriteState,
  kind: FavoriteKind,
  id: string,
) {
  const key = kind === 'article' ? 'articles' : 'locations';
  const current = favorites[key];
  const next = current.includes(id)
    ? current.filter(item => item !== id)
    : [...current, id];

  return {
    ...favorites,
    [key]: next,
  };
}
