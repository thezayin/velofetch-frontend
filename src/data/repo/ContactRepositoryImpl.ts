import type { ContactReceipt, ContactSubmission } from "@/domain/entities/contact";
import type { ContactRepository } from "@/domain/repo/ContactRepository";
import { HttpApiClient } from "../datasource/HttpApiClient";
import { ApiMappers, type ContactResponseDto } from "../mapper/apiMappers";

export class ContactRepositoryImpl implements ContactRepository {
  constructor(private readonly client: HttpApiClient) {}

  async submitContact(submission: ContactSubmission): Promise<ContactReceipt> {
    const dto = await this.client.request<ContactResponseDto>("/api/v1/contact", {
      method: "POST",
      body: {
        name: submission.name,
        email: submission.email,
        message: submission.message,
        gdpr_consent: submission.gdprConsent,
        turnstile_token: submission.turnstileToken,
      },
    });
    return ApiMappers.mapContactReceipt(dto);
  }
}
