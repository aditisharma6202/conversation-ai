'use client';

import { useEffect, useState } from 'react';
import { getJobStatus } from '@/lib/api';
import type { JobStatus } from '@/types/conversation';

export const useJobStatus = (jobId: string, pollIntervalMs = 1500) => {
  const [status, setStatus] = useState<JobStatus>('queued');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let isMounted = true;
    let interval: NodeJS.Timeout;

    const poll = async () => {
      const next = await getJobStatus(jobId);
      if (!isMounted) return;
      setStatus(next.status);
      setProgress(next.progress);
    };

    poll();
    interval = setInterval(poll, pollIntervalMs);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [jobId, pollIntervalMs]);

  return { status, progress, isComplete: status === 'completed' };
};
