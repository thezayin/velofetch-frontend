import type { ContactReceipt, ContactSubmission } from "../entities/contact";

export interface ContactRepository {
  submitContact(submission: ContactSubmission): Promise<ContactReceipt>;
}
