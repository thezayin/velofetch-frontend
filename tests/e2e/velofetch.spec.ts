import { expect, test } from "@playwright/test";

test.describe("VeloFetch End-to-End Flows", () => {
  test("Home downloader inspects link and completes job via polling fallback", async ({
    page,
  }) => {
    await page.route("**/api/v1/config", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          ads_enabled: true,
          countdown_seconds: 1,
          max_file_size_mb: 500,
          supported_platforms: ["youtube", "tiktok", "instagram", "generic"],
        }),
      })
    );

    await page.route("**/api/v1/inspect", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          source_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          platform: "youtube",
          title: "Sample HD Video",
          duration_seconds: 95,
          formats: [
            {
              format_id: "1080p",
              quality_label: "1080p Full HD",
              ext: "mp4",
              has_video: true,
              has_audio: true,
              is_watermark_free: true,
              filesize_bytes: 25_000_000,
            },
          ],
        }),
      })
    );

    await page.route("**/api/v1/jobs", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          job_id: "job-e2e-100",
          status: "queued",
          progress: 0.2,
          stage: "Queued in worker",
          filename: "sample-hd.mp4",
        }),
      })
    );

    await page.route("**/api/v1/jobs/job-e2e-100/events", (route) =>
      route.abort("failed")
    );

    let pollCount = 0;
    await page.route("**/api/v1/jobs/job-e2e-100", (route) => {
      pollCount += 1;
      if (pollCount === 1) {
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            job_id: "job-e2e-100",
            status: "processing",
            progress: 0.75,
            stage: "Merging streams",
            filename: "sample-hd.mp4",
          }),
        });
      }
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          job_id: "job-e2e-100",
          status: "ready",
          progress: 1,
          stage: "Ready",
          filename: "sample-hd.mp4",
          download_url: "https://files.velofetch.app/sample-hd.mp4",
        }),
      });
    });

    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Download Any Video/i })
    ).toBeVisible();

    await page
      .getByLabel("Video or webpage URL")
      .fill("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    await page.getByRole("button", { name: "Fetch Video" }).click();

    await expect(page.getByText("Sample HD Video")).toBeVisible();
    await page.getByRole("button", { name: "Download" }).first().click();

    await expect(page.getByText("Ready to save!")).toBeVisible({
      timeout: 10000,
    });
    await expect(
      page.getByRole("link", { name: /Save File/i })
    ).toHaveAttribute("href", "https://files.velofetch.app/sample-hd.mp4");
  });

  test("Platform SEO routes render tailored headings and metadata", async ({
    page,
  }) => {
    const routes = [
      { path: "/youtube", heading: "YouTube 4K Video Downloader" },
      { path: "/tiktok", heading: "TikTok Video Downloader" },
      { path: "/instagram", heading: "Instagram Reels Downloader" },
      { path: "/facebook", heading: "Facebook Video Downloader" },
      { path: "/twitter", heading: "X (Twitter) Video Downloader" },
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
    await page.route("**/api/v1/contact", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          status: "ok",
          reference_id: "VF-REF-7788",
        }),
      })
    );

    await page.goto("/contact");
    await page.getByPlaceholder("Alex Morgan").fill("Zain Shahid");
    await page.getByPlaceholder("alex@example.com").fill("zain@example.com");
    await page
      .getByPlaceholder("Describe your support inquiry, GDPR request, or copyright notice...")
      .fill("Please process my request.");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Submit Inquiry" }).click();

    await expect(page.getByText("VF-REF-7788")).toBeVisible();
  });

  test("Admin DLQ dashboard lists, replays, and purges failed jobs", async ({
    page,
  }) => {
    let purged = false;

    await page.route("**/api/v1/admin/dlq**", async (route) => {
      const req = route.request();
      const method = req.method();
      const url = req.url();

      if (method === "GET") {
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            items: purged
              ? []
              : [
                  {
                    job_id: "dlq-job-001",
                    source_url: "https://example.com/broken.mp4",
                    error_message: "403 Forbidden from origin",
                    replay_count: 1,
                  },
                ],
            total_count: purged ? 0 : 1,
          }),
        });
      }

      if (method === "POST" && url.includes("/replay")) {
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ status: "requeued", job_id: "dlq-job-001" }),
        });
      }

      if (method === "DELETE") {
        purged = true;
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ purged_count: 1 }),
        });
      }

      return route.continue();
    });

    await page.goto("/admin");
    await page.getByPlaceholder("Enter X-Admin-Key...").fill("zain1234");
    await page.getByRole("button", { name: "Load Queue" }).click();

    await expect(page.getByText("dlq-job-001")).toBeVisible();
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(page.getByText(/Requeued job dlq-job-001/i)).toBeVisible();

    await page.getByRole("button", { name: "Purge All" }).click();
    await expect(page.getByText(/Purged 1 dead-letter jobs/i)).toBeVisible();
  });
});
