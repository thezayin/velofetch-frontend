export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
  gdprConsent: boolean;
  turnstileToken: string | null;
}

export interface ContactReceipt {
  status: string;
  referenceId: string;
}
