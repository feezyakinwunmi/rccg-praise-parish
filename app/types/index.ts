export interface MonthlyWord {
  id: string;
  title: string;
  verse: string;
  message: string;
  image: string;
  date: string;
  /** True when the image is a designed flyer with its own text: it is then
   *  shown whole beside the words, not behind them. */
  poster?: boolean;
}

export interface WeeklyPrayer {
  id: string;
  title: string;
  prayer: string;
  verse: string;
  week: number;
  date: string;
}