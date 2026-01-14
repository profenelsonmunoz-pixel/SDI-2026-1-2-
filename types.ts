
export type ActivityType = 'apertura' | 'admin' | 'informe' | 'break' | 'trabajo';
export type ActivityStatus = 'upcoming' | 'current' | 'completed';

export interface ScheduleItem {
  id: number;
  date: string;
  startTime: string;
  endTime: string;
  activity: string;
  leader: string;
  location: string;
  observations: string;
  product: string;
  type: ActivityType;
  link?: string;
}

export interface ProcessedActivity extends ScheduleItem {
  status: ActivityStatus;
  startMin: number;
  endMin: number;
}
