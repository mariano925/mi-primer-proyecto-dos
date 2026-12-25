export type Lang = 'es' | 'en';

export type GenreId =
  | 'all'
  | 'rock'
  | 'reggae'
  | 'folclore'
  | 'electronica'
  | 'cumbia'
  | 'batucada';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export interface HeroSlide {
  id: string;
  kicker: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  alt: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
  coordinates: string;
  indexLabel: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  meta: LocalizedText;
  fig: string;
}

export interface InfoCard {
  index: string;
  title: LocalizedText;
  text: LocalizedText;
  kicker?: LocalizedText;
  image?: string;
  imageAlt?: LocalizedText;
  videoUrl?: string;
  videoLabel?: LocalizedText;
}

export interface ArtistCardItem {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
  date: LocalizedText;
  location: LocalizedText;
  genre: Exclude<GenreId, 'all'>;
  isAd?: boolean;
}

export interface GenreGroup {
  id: Exclude<GenreId, 'all'>;
  title: LocalizedText;
  index: string;
  artists: ArtistCardItem[];
}

export interface StoryItem {
  index: string;
  title: LocalizedText;
  text: LocalizedText;
  meta: LocalizedText;
}
