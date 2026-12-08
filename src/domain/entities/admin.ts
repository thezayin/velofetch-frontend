export interface DlqJob {
  jobId: string;
  jobType: string;
  sourceUrl: string | null;
  sourceUrls: string[] | null;
  formatId: string;
  errorMessage: string | null;
  replayCount: number;
}

export interface DlqSnapshot {
  totalCount: number;
  returnedCount: number;
  items: DlqJob[];
}
