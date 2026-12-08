import type { ContactReceipt, ContactSubmission } from "../entities/media";

export interface ContactRepository {
  submit(payload: ContactSubmission): Promise<ContactReceipt>;
}
