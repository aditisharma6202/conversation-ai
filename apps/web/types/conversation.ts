export type JobStatus = 'queued' | 'processing' | 'completed' | 'failed';

export type Speaker = {
  id: string;
  name: string;
  color: string;
};

export type TranscriptSegment = {
  id: string;
  speakerId: string;
  startTime: number;
  endTime: number;
  text: string;
};

export type Moment = {
  id: string;
  title: string;
  description: string;
  timestamp: number;
  sentiment: 'positive' | 'neutral' | 'tense';
};

export type CoachingTip = {
  id: string;
  title: string;
  detail: string;
};

export type ConversationResult = {
  jobId: string;
  summary: string;
  speakers: Speaker[];
  transcript: TranscriptSegment[];
  moments: Moment[];
  coaching: CoachingTip[];
  insights: string[];
};

export type ConversationJob = {
  id: string;
  status: JobStatus;
  createdAt: string;
};
