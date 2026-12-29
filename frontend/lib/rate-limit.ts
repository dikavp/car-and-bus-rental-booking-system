import { headers } from "next/headers";

const hits = new Map<string, number[]>();

export async function isRateLimited(
  action: string,
  max: number,
  windowMs: number,
) {
  const forwarded = (await headers()).get("x-forwarded-for");
  const ip = forwarded?.split(",")[0].trim() ?? "local";
  const key = `${action}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}
