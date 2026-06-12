import type {ImageSourcePropType} from 'react-native';

export type TabKey =
  | 'locations'
  | 'articles'
  | 'map'
  | 'quiz'
  | 'facts'
  | 'favorites';

export type LocationRoute = {
  id: string;
  title: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  summary: string;
  description: string[];
  image: ImageSourcePropType;
};

export type ArticleRoute = {
  id: string;
  title: string;
  year: string;
  summary: string;
  body: string[];
  image: ImageSourcePropType;
};

export type QuizQuestion = {
  id: string;
  topic: string;
  question: string;
  answers: string[];
  correctAnswer: string;
};

export type FavoriteKind = 'article' | 'location';

export type FavoriteState = {
  articles: string[];
  locations: string[];
};

export type DetailRoute =
  | {
      type: 'article';
      id: string;
    }
  | {
      type: 'location';
      id: string;
    };
