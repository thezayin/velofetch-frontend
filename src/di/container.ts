import { HttpApiClient } from "@/data/datasource/HttpApiClient";
import { AdminDlqRepositoryImpl } from "@/data/repo/AdminDlqRepositoryImpl";
import { ContactRepositoryImpl } from "@/data/repo/ContactRepositoryImpl";
import { HistoryRepositoryImpl } from "@/data/repo/HistoryRepositoryImpl";
import { MediaRepositoryImpl } from "@/data/repo/MediaRepositoryImpl";
import {
  type InspectUrlUseCase,
  InspectUrlUseCaseImpl,
} from "@/domain/usecase/InspectUrlUseCase";
import {
  type ManageDlqUseCase,
  ManageDlqUseCaseImpl,
} from "@/domain/usecase/ManageDlqUseCase";
import {
  type ManageDownloadUseCase,
  ManageDownloadUseCaseImpl,
} from "@/domain/usecase/ManageDownloadUseCase";
import {
  type SubmitContactUseCase,
  SubmitContactUseCaseImpl,
} from "@/domain/usecase/SubmitContactUseCase";

const httpClient = new HttpApiClient();
const mediaRepo = new MediaRepositoryImpl(httpClient);
const historyRepo = new HistoryRepositoryImpl();
const contactRepo = new ContactRepositoryImpl(httpClient);
const adminDlqRepo = new AdminDlqRepositoryImpl(httpClient);

export interface AppContainer {
  inspectUrlUseCase: InspectUrlUseCase;
  manageDownloadUseCase: ManageDownloadUseCase;
  submitContactUseCase: SubmitContactUseCase;
  manageDlqUseCase: ManageDlqUseCase;
}

export const container: AppContainer = {
  inspectUrlUseCase: new InspectUrlUseCaseImpl(mediaRepo),
  manageDownloadUseCase: new ManageDownloadUseCaseImpl(mediaRepo, historyRepo),
  submitContactUseCase: new SubmitContactUseCaseImpl(contactRepo),
  manageDlqUseCase: new ManageDlqUseCaseImpl(adminDlqRepo),
};
