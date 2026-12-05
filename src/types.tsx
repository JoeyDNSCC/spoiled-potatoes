export interface Genre {
  id: number;
  title: string;
}

export interface AudienceRating {
  id: number;
  title: string;
}

export interface User {
  name: string;
}

export interface Review {
  id: number;
  movieId: number;
  description: string;
  rating: number;
  isPublished: boolean;
  createdBy: string;
  createdDate: string;
  user: User;
}

export interface Movie {
  id: number;
  title: string;
  description: string;
  runtime: number;
  releaseDate: string;
  createdDate: string;
  imageUrl: string;
  genre: Genre;
  audienceRating: AudienceRating;
  reviews?: Review[];
}
