export interface Movie {
  id: number;
  genreId: number;
  audienceRatingId: number;
  title: string;
  description: string;
  runtime: number;
  releaseDate: string;
  imageUrl: string;
  reviewCount: number;
  averageRating: number | null;
  createdDate: string;
  genre: Genre;
  audienceRating: AudienceRating;
  reviews: Review[] | null;
}

export interface Genre {
  id: number;
  title: string;
}

export interface AudienceRating {
  id: number;
  title: string;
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

export interface User {
  userId: string;
  name: string;
  email: string;
}
