export type Movie = {
  id: number;
  isDone: boolean;
  content: string;
  date: number;
}

export type MovieUpdate = Partial<Omit<Movie, 'id'>>
