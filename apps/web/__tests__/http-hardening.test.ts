// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { readBoundedJson, readBoundedText } from "@/lib/http/boundedBody";
import { safeRedirectPath } from "@/lib/http/safeRedirect";

const ORIGIN = "https://app.example";

function chunkedRequest(chunks: string[]): Request {
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
  // No Content-Length header: this is what a chunked upload looks like.
  return new Request(`${ORIGIN}/api/x`, {
    method: "POST",
    body: stream,
    // @ts-expect-error Node's fetch requires duplex for stream bodies.
    duplex: "half",
  });
}

describe("safeRedirectPath", () => {
  it.each([
    ["/auth/update-password", "/auth/update-password"],
    ["/patients?tab=open#top", "/patients?tab=open#top"],
    ["/", "/"],
  ])("keeps same-origin path %s", (input, expected) => {
    expect(safeRedirectPath(input, ORIGIN)).toBe(expected);
  });

  it.each([
    null,
    "",
    "https://evil.example/",
    "//evil.example",
    "/\\evil.example",
    "/\\/evil.example",
    "/\t/evil.example",
    "/\n/evil.example",
    "\\\\evil.example",
    "javascript:alert(1)",
  ])("refuses off-site target %j", (input) => {
    expect(safeRedirectPath(input, ORIGIN)).toBe("/");
  });
});

describe("auth callback redirect", () => {
  it("does not follow a backslash next parameter off-site", async () => {
    vi.resetModules();
    vi.doMock("next/headers", () => ({ cookies: async () => ({}) }));
    vi.doMock("@/utils/supabase/server", () => ({
      createClient: () => ({
        auth: { exchangeCodeForSession: async () => ({ error: null }) },
      }),
    }));
    const { GET } = await import("@/app/auth/callback/route");
    const response = await GET(
      new Request(
        `${ORIGIN}/auth/callback?code=abc&next=${encodeURIComponent("/\\evil.example")}`
      ) as never
    );
    expect(new URL(response.headers.get("location")!).origin).toBe(ORIGIN);
    vi.doUnmock("next/headers");
    vi.doUnmock("@/utils/supabase/server");
  });
});

describe("readBoundedText / readBoundedJson", () => {
  it("refuses a declared length over the limit without reading", async () => {
    const request = new Request(`${ORIGIN}/api/x`, {
      method: "POST",
      body: "x".repeat(10),
      headers: { "content-length": "999" },
    });
    expect(await readBoundedText(request, 100)).toEqual({
      ok: false,
      reason: "too_large",
    });
  });

  it("refuses a chunked body with no Content-Length once it passes the limit", async () => {
    const request = chunkedRequest(["a".repeat(60), "b".repeat(60)]);
    expect(request.headers.get("content-length")).toBeNull();
    expect(await readBoundedText(request, 100)).toEqual({
      ok: false,
      reason: "too_large",
    });
  });

  it("counts bytes, not characters", async () => {
    // 40 Persian letters = 80 UTF-8 bytes.
    const request = chunkedRequest(["س".repeat(40)]);
    expect((await readBoundedText(request, 79)).ok).toBe(false);
    expect((await readBoundedText(chunkedRequest(["س".repeat(40)]), 80)).ok).toBe(true);
  });

  it("parses JSON within the limit", async () => {
    const request = chunkedRequest(['{"a":', "1}"]);
    expect(await readBoundedJson(request, 100)).toEqual({
      ok: true,
      value: { a: 1 },
    });
  });

  it("reports malformed JSON and invalid UTF-8 as invalid", async () => {
    expect(await readBoundedJson(chunkedRequest(["{nope"]), 100)).toEqual({
      ok: false,
      reason: "invalid",
    });
    const bad = new Request(`${ORIGIN}/api/x`, {
      method: "POST",
      body: new Uint8Array([0xff, 0xfe]),
    });
    expect(await readBoundedText(bad, 100)).toEqual({
      ok: false,
      reason: "invalid",
    });
  });
});
