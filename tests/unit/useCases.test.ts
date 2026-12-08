import { describe, expect, it, vi } from "vitest";
import { DomainError } from "@/domain/errors/DomainError";
import type { AdminDlqRepository } from "@/domain/repo/AdminDlqRepository";
import type { ContactRepository } from "@/domain/repo/ContactRepository";
import type { HistoryRepository } from "@/domain/repo/HistoryRepository";
import type { MediaRepository } from "@/domain/repo/MediaRepository";
import { InspectUrlUseCaseImpl } from "@/domain/usecase/InspectUrlUseCase";
import { ManageDlqUseCaseImpl } from "@/domain/usecase/ManageDlqUseCase";
import { ManageDownloadUseCaseImpl } from "@/domain/usecase/ManageDownloadUseCase";
import { SubmitContactUseCaseImpl } from "@/domain/usecase/SubmitContactUseCase";

describe("Domain UseCases", () => {
  it("InspectUrlUseCaseImpl trims URL and rejects blank input", async () => {
    const mediaRepo = {
      getPublicConfig: vi.fn(),
      inspectUrl: vi.fn().mockResolvedValue({
        sourceUrl: "https://youtube.com/watch?v=abc",
        platform: "youtube",
        isMultiVideo: false,
        count: 1,
        items: [],
      }),
      enqueueDownload: vi.fn(),
      enqueueBatchDownload: vi.fn(),
      getJobStatus: vi.fn(),
      subscribeToJob: vi.fn(),
      resolveDownloadUrl: vi.fn(),
    } satisfies MediaRepository;

    const useCase = new InspectUrlUseCaseImpl(mediaRepo);

    await expect(useCase.execute("   ", null)).rejects.toThrow(DomainError);
    await useCase.execute("  https://youtube.com/watch?v=abc  ", "tok-1");
    expect(mediaRepo.inspectUrl).toHaveBeenCalledWith(
      "https://youtube.com/watch?v=abc",
      "tok-1"
    );
  });

  it("ManageDownloadUseCaseImpl records completed job into history", () => {
    const mediaRepo = {
      getPublicConfig: vi.fn(),
      inspectUrl: vi.fn(),
      enqueueDownload: vi.fn(),
      enqueueBatchDownload: vi.fn(),
      getJobStatus: vi.fn(),
      subscribeToJob: vi.fn(),
      resolveDownloadUrl: vi.fn((u) => `http://localhost:8000${u}`),
    } satisfies MediaRepository;

    const historyRepo: HistoryRepository = {
      getAll: vi.fn(() => []),
      save: vi.fn((entry) => [
        { ...entry, id: "h-1", createdAt: "2026-12-08T14:00:00Z" },
      ]),
      clear: vi.fn(),
    };

    const useCase = new ManageDownloadUseCaseImpl(mediaRepo, historyRepo);
    const saved = useCase.recordCompleted(
      {
        id: "m-1",
        title: "Sample Video",
        sourceUrl: "https://x.com/u/status/1",
        platform: "twitter",
        thumbnailUrl: null,
        author: null,
        durationSeconds: 10,
        formats: [],
      },
      {
        jobId: "j-1",
        status: "ready",
        downloadUrl: "/api/v1/files/out.mp4",
        filename: "out.mp4",
        errorMessage: null,
        expiresAt: null,
        stage: "ready",
        progress: 100,
        downloadedBytes: 1024,
        totalBytes: 1024,
        uploadBytes: null,
      }
    );

    expect(saved).toHaveLength(1);
    expect(saved[0].filename).toBe("out.mp4");
    expect(useCase.resolveDownloadUrl("/api/v1/files/out.mp4")).toBe(
      "http://localhost:8000/api/v1/files/out.mp4"
    );
  });

  it("SubmitContactUseCaseImpl enforces GDPR consent before calling repo", async () => {
    const contactRepo: ContactRepository = {
      submit: vi.fn().mockResolvedValue({ status: "received", referenceId: "ref-1" }),
    };
    const useCase = new SubmitContactUseCaseImpl(contactRepo);

    await expect(
      useCase.execute({
        name: "Zain",
        email: "zain@example.com",
        message: "Test inquiry",
        gdprConsent: false,
        turnstileToken: null,
      })
    ).rejects.toThrow("GDPR consent is required");

    const receipt = await useCase.execute({
      name: "Zain",
      email: "zain@example.com",
      message: "Test inquiry",
      gdprConsent: true,
      turnstileToken: "tok",
    });
    expect(receipt.referenceId).toBe("ref-1");
  });

  it("ManageDlqUseCaseImpl rejects empty admin keys", async () => {
    const dlqRepo: AdminDlqRepository = {
      list: vi.fn(),
      replayOne: vi.fn(),
      replayAll: vi.fn(),
      purgeAll: vi.fn(),
    };
    const useCase = new ManageDlqUseCaseImpl(dlqRepo);

    await expect(useCase.list("   ")).rejects.toThrow("Admin key is required.");
  });
});
