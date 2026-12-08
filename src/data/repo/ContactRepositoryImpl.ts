import type { ContactReceipt, ContactSubmission } from "@/domain/entities/media";
import type { ContactRepository } from "@/domain/repo/ContactRepository";
import { HttpApiClient } from "../datasource/HttpApiClient";

interface ContactResponseDto {
  status: string;
  reference_id: string;
}

export class ContactRepositoryImpl implements ContactRepository {
  constructor(private readonly client: HttpApiClient) {}

  async submit(payload: ContactSubmission): Promise<ContactReceipt> {
    const dto = await this.client.requestJson<ContactResponseDto>(
      "/api/v1/contact",
      {
        method: "POST",
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          message: payload.message,
          gdpr_consent: payload.gdprConsent,
          turnstile_token: payload.turnstileToken,
        }),
      },
      "submit_contact"
    );
    return {
      status: dto.status,
      referenceId: dto.reference_id,
    };
  }
}
