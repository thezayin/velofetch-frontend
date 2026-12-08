import { InspectUrlUseCase } from "@/domain/usecase/InspectUrlUseCase";
import { ManageConsentUseCase } from "@/domain/usecase/ManageConsentUseCase";
import { ManageDlqUseCase } from "@/domain/usecase/ManageDlqUseCase";
import { ManageDownloadUseCase } from "@/domain/usecase/ManageDownloadUseCase";
import { SubmitContactUseCase } from "@/domain/usecase/SubmitContactUseCase";
import { HttpApiClient } from "../datasource/HttpApiClient";
import { TelemetryTracker } from "../datasource/telemetry";
import { AdminDlqRepositoryImpl } from "../repo/AdminDlqRepositoryImpl";
import { ConsentRepositoryImpl } from "../repo/ConsentRepositoryImpl";
import { ContactRepositoryImpl } from "../repo/ContactRepositoryImpl";
import { MediaRepositoryImpl } from "../repo/MediaRepositoryImpl";

export class AppContainer {
  readonly httpClient: HttpApiClient;
  readonly telemetry: TelemetryTracker;
  readonly inspectUrlUseCase: InspectUrlUseCase;
  readonly manageDownloadUseCase: ManageDownloadUseCase;
  readonly submitContactUseCase: SubmitContactUseCase;
  readonly manageConsentUseCase: ManageConsentUseCase;
  readonly manageDlqUseCase: ManageDlqUseCase;

  constructor(baseUrl?: string) {
    this.httpClient = new HttpApiClient(baseUrl);
    this.telemetry = new TelemetryTracker();

    const mediaRepo = new MediaRepositoryImpl(this.httpClient);
    const contactRepo = new ContactRepositoryImpl(this.httpClient);
    const consentRepo = new ConsentRepositoryImpl();
    const adminRepo = new AdminDlqRepositoryImpl(this.httpClient);

    this.inspectUrlUseCase = new InspectUrlUseCase(mediaRepo);
    this.manageDownloadUseCase = new ManageDownloadUseCase(mediaRepo);
    this.submitContactUseCase = new SubmitContactUseCase(contactRepo);
    this.manageConsentUseCase = new ManageConsentUseCase(consentRepo);
    this.manageDlqUseCase = new ManageDlqUseCase(adminRepo);
  }
}

export const appContainer = new AppContainer();
