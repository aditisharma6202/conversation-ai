'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createJob } from '@/lib/api';
import { formatBytes } from '@/lib/audio';

export default function AudioUploader() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const helperText = useMemo(() => {
    if (!file) {
      return 'Upload MP3, WAV, or M4A. We keep things private by default.';
    }
    return `${file.name} • ${formatBytes(file.size)}`;
  }, [file]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file || isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    const job = await createJob(file);
    router.push(`/processing/${job.id}`);
  };

  return (
    <form
      className="rounded-3xl border border-border bg-surface/80 p-6 shadow-[0_12px_30px_rgba(59,54,52,0.06)] backdrop-blur"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-4">
        <label className="text-sm font-semibold text-text-secondary">Audio file</label>
        <div className="flex flex-col gap-3">
          <input
            type="file"
            accept="audio/*"
            className="w-full rounded-2xl border border-dashed border-border bg-elevated px-4 py-6 text-sm text-text-secondary file:mr-4 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-2 file:text-white"
            onChange={(event) => {
              const selected = event.target.files?.[0] ?? null;
              setFile(selected);
            }}
          />
          <p className="text-xs text-text-muted">{helperText}</p>
        </div>
        <button
          type="submit"
          disabled={!file || isSubmitting}
          className="flex items-center justify-center rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover active:bg-primary-pressed disabled:cursor-not-allowed disabled:bg-disabled"
        >
          {isSubmitting ? 'Starting analysis...' : 'Upload & analyze'}
        </button>
      </div>
    </form>
  );
}
