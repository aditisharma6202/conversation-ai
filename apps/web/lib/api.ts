import type {
  CoachingTip,
  ConversationJob,
  ConversationResult,
  JobStatus,
  Moment,
  Speaker,
  TranscriptSegment
} from '@/types/conversation';

const jobStartTimes = new Map<string, number>();

const getNow = () => Date.now();

const makeId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `job-${Math.random().toString(36).slice(2, 10)}`;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const createJob = async (file: File): Promise<ConversationJob> => {
  await delay(600);
  const id = makeId();
  jobStartTimes.set(id, getNow());
  return {
    id,
    status: 'queued',
    createdAt: new Date().toISOString()
  };
};

export const getJobStatus = async (jobId: string) => {
  const startedAt = jobStartTimes.get(jobId) ?? getNow();
  const elapsedSeconds = Math.round((getNow() - startedAt) / 1000);
  let status: JobStatus = 'queued';
  let progress = Math.min(100, Math.round((elapsedSeconds / 12) * 100));

  if (elapsedSeconds > 2) {
    status = 'processing';
  }
  if (elapsedSeconds > 12) {
    status = 'completed';
    progress = 100;
  }

  return { status, progress };
};

const speakers: Speaker[] = [
  { id: 'speaker-1', name: 'Jordan (Support)', color: '#2F8B83' },
  { id: 'speaker-2', name: 'Taylor (Customer)', color: '#5C6672' }
];

const transcript: TranscriptSegment[] = [
  {
    id: 't1',
    speakerId: 'speaker-2',
    startTime: 4,
    endTime: 18,
    text: 'Hi, I wanted to check the status of the refund on my recent order.'
  },
  {
    id: 't2',
    speakerId: 'speaker-1',
    startTime: 19,
    endTime: 31,
    text: 'Absolutely. Let me pull up the order and get you the latest update.'
  },
  {
    id: 't3',
    speakerId: 'speaker-1',
    startTime: 32,
    endTime: 46,
    text: 'It looks like the refund was initiated yesterday and should land in 3-5 days.'
  },
  {
    id: 't4',
    speakerId: 'speaker-2',
    startTime: 47,
    endTime: 60,
    text: 'Great, thank you for confirming. Is there a way to expedite it?'
  }
];

const moments: Moment[] = [
  {
    id: 'm1',
    title: 'Customer checks refund status',
    description: 'Customer seeks clarity on timing and next steps.',
    timestamp: 6,
    sentiment: 'neutral'
  },
  {
    id: 'm2',
    title: 'Agent provides resolution window',
    description: 'Agent shares expected timeline and sets expectations.',
    timestamp: 30,
    sentiment: 'positive'
  }
];

const coaching: CoachingTip[] = [
  {
    id: 'c1',
    title: 'Offer a proactive follow-up',
    detail: 'Consider asking how the customer prefers to be updated if timing changes.'
  },
  {
    id: 'c2',
    title: 'Confirm understanding',
    detail: 'Close the section with a brief recap to keep alignment.'
  }
];

const insights = [
  'The customer’s primary concern was refund timing and transparency.',
  'The agent provided a clear timeline and set expectations.',
  'A proactive follow-up option would increase customer confidence.'
];

export const getJobResults = async (jobId: string): Promise<ConversationResult> => {
  return {
    jobId,
    summary: 'Refund timing inquiry handled with clear expectations and calm tone.',
    speakers,
    transcript,
    moments,
    coaching,
    insights
  };
};
