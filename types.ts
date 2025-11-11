
export enum GameState {
  MENU,
  PLAYING,
  PENALTY,
  GAMEOVER,
  WIN,
}

export interface GameSettings {
  subject: string;
  grade: string;
  difficulty: string;
  theme: string;
  music: string;
}

export interface Question {
  question: string;
  answer: string;
}
