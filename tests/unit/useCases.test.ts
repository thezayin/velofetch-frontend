import { describe, expect, it, vi } from "vitest";
import { InspectUrlUseCase } from "@/domain/usecase/InspectUrlUseCase";
import { SubmitContactUseCase } from "@/domain/usecase/SubmitContactUseCase";
import type { MediaRepository } from "@/domain/repo/MediaRepository";
import type { ContactRepository } from "@/domain/repo/ContactRepository";

describe("Domain UseCases", () => {
  it("normalizes missing scheme and detects platform in InspectUrlUseCase", async () => {
    const inspectUrl = vi.fn().mockResolvedValue({
      sourceUrl: "https://www.youtube.com/watch?v=abc",
      platform: "youtube",
      isMultiVideo: false,
      count: 1,
      items: [],
    });

    const repo = { inspectUrl } as unknown as MediaRepository;
    const useCase = new InspectUrlUseCase(repo);

    await useCase.execute("www.youtube.com/watch?v=abc", "token-1");
    expect(inspectUrl).toHaveBeenCalledWith(
      "https://www.youtube.com/watch?v=abc",
      "token-1"
    );
    expect(InspectUrlUseCase.detectPlatform("https://vm.tiktok.com/123")).toBe(
      "tiktok"
    );
  });

  it("rejects invalid URLs with DomainError", async () => {
    const repo = {} as MediaRepository;
    const useCase = new InspectUrlUseCase(repo);

    await expect(useCase.execute("not a url", null)).rejects.toThrow(
      /valid public URL/i
    );
  });

  it("enforces GDPR consent in SubmitContactUseCase", async () => {
    const repo = { submitContact: vi.fn() } as unknown as ContactRepository;
    const useCase = new SubmitContactUseCase(repo);

    await expect(
      useCase.execute({
        name: "Alex Morgan",
        email: "alex@example.com",
        message: "Please review my support request.",
        gdprConsent: false,
        turnstileToken: null,
      })
    ).rejects.toThrow(/GDPR/i);
  });
});
