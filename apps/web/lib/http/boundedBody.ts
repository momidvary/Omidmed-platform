/**
 * Read a request body with a hard byte limit enforced while streaming.
 *
 * A Content-Length check alone is not enough: a chunked request has no
 * Content-Length header, and `request.json()` / `request.text()` would then
 * buffer an unbounded body. The declared length is still checked first so an
 * honest oversized request is refused without reading it.
 */
export type BoundedBodyResult<T> =
  | { ok: true; value: T }
  | { ok: false; reason: "too_large" | "invalid" };

export async function readBoundedText(
  request: Request,
  maxBytes: number
): Promise<BoundedBodyResult<string>> {
  const declared = request.headers.get("content-length");
  if (declared !== null) {
    const length = Number(declared);
    if (!Number.isFinite(length) || length < 0) {
      return { ok: false, reason: "invalid" };
    }
    if (length > maxBytes) return { ok: false, reason: "too_large" };
  }

  const reader = request.body?.getReader();
  if (!reader) return { ok: false, reason: "invalid" };

  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, reason: "too_large" };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, reason: "invalid" };
  } finally {
    reader.releaseLock();
  }

  const buffer = new Uint8Array(bytes);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return {
      ok: true,
      value: new TextDecoder("utf-8", { fatal: true }).decode(buffer),
    };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}

export async function readBoundedJson(
  request: Request,
  maxBytes: number
): Promise<BoundedBodyResult<unknown>> {
  const text = await readBoundedText(request, maxBytes);
  if (!text.ok) return text;
  try {
    return { ok: true, value: JSON.parse(text.value) as unknown };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}
