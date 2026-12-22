export type Exercise = {
  id: number;
  name: string;
  group: string;
  equipment: string;
  sets: number;
  reps: string;
  image: string;
};
export type Reminder = {
  id: number;
  text: string;
  time: string;
  active: boolean;
};
