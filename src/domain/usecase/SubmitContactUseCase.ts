import type { ContactReceipt, ContactSubmission } from "../entities/media";
import { DomainError } from "../errors/DomainError";
import type { ContactRepository } from "../repo/ContactRepository";

export interface SubmitContactUseCase {
  execute(submission: ContactSubmission): Promise<ContactReceipt>;
}

export class SubmitContactUseCaseImpl implements SubmitContactUseCase {
  constructor(private readonly contactRepo: ContactRepository) {}

  async execute(submission: ContactSubmission): Promise<ContactReceipt> {
    if (!submission.gdprConsent) {
      throw new DomainError(
        "INVALID_INPUT",
        "GDPR consent is required before submitting."
      );
    }
    return this.contactRepo.submit(submission);
  }
}
