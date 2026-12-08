import type { ContactReceipt, ContactSubmission } from "../entities/contact";
import { DomainError } from "../errors/DomainError";
import type { ContactRepository } from "../repo/ContactRepository";

export class SubmitContactUseCase {
  constructor(private readonly contactRepo: ContactRepository) {}

  async execute(submission: ContactSubmission): Promise<ContactReceipt> {
    const name = submission.name.trim();
    const email = submission.email.trim();
    const message = submission.message.trim();

    if (name.length < 2) {
      throw new DomainError(
        "Please enter your full name.",
        "VALIDATION_ERROR",
        400
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new DomainError(
        "Please enter a valid email address.",
        "VALIDATION_ERROR",
        400
      );
    }
    if (message.length < 10) {
      throw new DomainError(
        "Please provide a message of at least 10 characters.",
        "VALIDATION_ERROR",
        400
      );
    }
    if (!submission.gdprConsent) {
      throw new DomainError(
        "Please accept the GDPR privacy notice before sending.",
        "VALIDATION_ERROR",
        400
      );
    }

    return this.contactRepo.submitContact({
      name,
      email,
      message,
      gdprConsent: true,
      turnstileToken: submission.turnstileToken,
    });
  }
}
