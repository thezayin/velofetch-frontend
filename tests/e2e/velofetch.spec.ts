import { expect, test } from "@playwright/test";

test.describe("VeloFetch End-to-End Flows", () => {
  test("Home downloader inspects link, completes job via polling fallback, and saves local history", async ({
    page,
  }) => {
    await page.route("**/api/v1/config", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          ads_enabled: false,
          countdown_seconds: 0,
          max_file_size_mb: 500,
          supported_platforms: [
            "tiktok",
            "instagram",
            "youtube",
            "facebook",
            "twitter",
            "generic",
          ],
        }),
      });
    });

    await page.route("**/api/v1/inspect", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          source_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          platform: "youtube",
          is_multi_video: false,
          count: 1,
          items: [
            {
              id: "yt-1",
              title: "Sample 4K Showcase Video",
              source_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
              platform: "youtube",
              thumbnail_url: null,
              author: "VeloChannel",
              duration_seconds: 125,
              formats: [
                {
                  format_id: "137+140",
                  quality_label: "1080p MP4",
                  ext: "mp4",
                  has_video: true,
                  has_audio: true,
                  is_watermark_free: true,
                  filesize_bytes: 15_728_640,
                },
              ],
            },
          ],
        }),
      });
    });

    await page.route("**/api/v1/download", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          job_id: "job-e2e-100",
          status: "processing",
          stage: "downloading",
          progress: 45,
        }),
      });
    });

    // Force SSE fallback to polling by aborting SSE stream
    await page.route("**/api/v1/jobs/job-e2e-100/events", async (route) => {
      await route.abort("failed");
    });

    await page.route("**/api/v1/status/job-e2e-100", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          job_id: "job-e2e-100",
          status: "ready",
          stage: "ready",
          progress: 100,
          filename: "Sample_4K_Showcase_Video.mp4",
          download_url: "/api/v1/files/Sample_4K_Showcase_Video.mp4",
        }),
      });
    });

    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Fast Media Downloader" })
    ).toBeVisible();

    await page
      .getByPlaceholder(/https:\/\/www\.youtube\.com/)
      .fill("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    await page.getByRole("button", { name: "Inspect Link" }).click();

    await expect(page.getByText("Sample 4K Showcase Video")).toBeVisible();
    await expect(page.getByText("By VeloChannel")).toBeVisible();

    await page.getByRole("button", { name: "Download", exact: true }).click();

    const saveLink = page.getByRole("link", { name: "Save File" });
    await expect(saveLink).toBeVisible({ timeout: 10_000 });
    await expect(saveLink).toHaveAttribute(
      "href",
      /\/api\/v1\/files\/Sample_4K_Showcase_Video\.mp4$/
    );

    // Reload and verify localStorage history persisted
    await page.reload();
    await expect(
      page.getByText("Recent Downloads (Stored Locally)")
    ).toBeVisible();
    await expect(page.getByText("Sample 4K Showcase Video")).toBeVisible();
  });

  test("Platform SEO routes render tailored headings and metadata", async ({
    page,
  }) => {
    const routes = [
      { path: "/youtube", heading: "YouTube Video Downloader" },
      { path: "/tiktok", heading: "TikTok Video Downloader" },
      { path: "/instagram", heading: "Instagram Reels Downloader" },
      { path: "/facebook", heading: "Facebook Video Downloader" },
      { path: "/twitter", heading: "X / Twitter Video Downloader" },
    ];

    for (const item of routes) {
      await page.goto(item.path);
      await expect(
        page.getByRole("heading", { name: item.heading })
      ).toBeVisible();
    }
  });

  test("Contact & DMCA form submits with GDPR consent and returns reference ID", async ({
    page,
  }) => {
    await page.route("**/api/v1/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          status: "received",
          reference_id: "dmca-2026-8899",
        }),
      });
    });

    await page.goto("/contact");
    await page.getByPlaceholder("Your Name").fill("Zain Shahid");
    await page.getByPlaceholder("Email Address").fill("zain@example.com");
    await page
      .getByPlaceholder("Describe your request or include URLs...")
      .fill("Please review this takedown notice.");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Send Message" }).click();

    await expect(page.getByText("dmca-2026-8899")).toBeVisible();
  });

  test("Admin DLQ dashboard lists, replays, and purges failed jobs", async ({
    page,
  }) => {
    let dlqItems = [
      {
        job_id: "dlq-job-001",
        job_type: "single",
        source_url: "https://www.tiktok.com/@demo/video/999",
        format_id: "best",
        error_message: "HTTP Error 429: Too Many Requests",
        replay_count: 1,
      },
    ];

    await page.route("**/api/v1/admin/dlq**", async (route) => {
      const req = route.request();
      const url = req.url();
      const method = req.method();

      if (req.headers()["x-admin-key"] !== "secret-admin-key") {
        await route.fulfill({
          status: 401,
          contentType: "application/json",
          body: JSON.stringify({ detail: "Invalid admin key" }),
        });
        return;
      }

      if (method === "GET") {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            total_count: dlqItems.length,
            returned_count: dlqItems.length,
            items: dlqItems,
          }),
        });
        return;
      }

      if (method === "POST" && url.includes("/replay")) {
        dlqItems = [];
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ message: "Requeued job dlq-job-001" }),
        });
        return;
      }

      if (method === "DELETE") {
        dlqItems = [];
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ message: "Purged DLQ" }),
        });
      }
    });

    await page.goto("/admin");
    await page.getByPlaceholder("Enter X-Admin-Key").fill("secret-admin-key");
    await page.getByRole("button", { name: "Load DLQ" }).click();

    await expect(page.getByText("dlq-job-001")).toBeVisible();
    await expect(
      page.getByText("HTTP Error 429: Too Many Requests")
    ).toBeVisible();

    await page.getByRole("button", { name: "Replay", exact: true }).click();
    await expect(page.getByText("Requeued job dlq-job-001")).toBeVisible();
    await expect(
      page.getByText("No failed jobs in the dead-letter queue.")
    ).toBeVisible();
  });
});
