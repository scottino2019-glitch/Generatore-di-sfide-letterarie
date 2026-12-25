export type GameType = 'anagrams' | 'riddles' | 'wordchain' | 'synonyms' | 'twisters' | 'rebus';

export interface GameContent {
  type: GameType;
  title: string;
  content: string;
  solution: string;
  hint?: string;
  level?: 'Base' | 'Medio' | 'Difficile' | 'Estremo';
  timeLimit?: number; // secondi, se presente la sfida è a tempo
  image?: string;
}
