
export interface Question {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export enum GameState {
  NotStarted,
  Loading,
  InProgress,
  Finished,
}
