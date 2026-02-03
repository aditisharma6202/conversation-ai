import type { JobStatus } from '@/types/conversation';

export type ResultsTab = 'transcript' | 'insights' | 'moments' | 'coaching';

export const getResultsTabs = ():
  | { label: string; value: ResultsTab }[]
  | [] => [
  { label: 'Transcript', value: 'transcript' },
  { label: 'Insights', value: 'insights' },
  { label: 'Moments', value: 'moments' },
  { label: 'Coaching', value: 'coaching' }
];

export const getStatusCopy = (status: JobStatus) => {
  switch (status) {
    case 'queued':
      return 'Queued for analysis';
    case 'processing':
      return 'Processing the audio';
    case 'completed':
      return 'Analysis complete';
    case 'failed':
      return 'Something went off track';
    default:
      return 'Processing';
  }
};

export const resultsPath = (jobId: string, tab: ResultsTab) =>
  `/results/${jobId}/${tab}`;
