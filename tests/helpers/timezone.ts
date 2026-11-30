const original = process.env.TZ

/** Runs `fn` as a device set to `zone` would; Node rereads TZ on every change. */
export function inZone<T>(zone: string, fn: () => T): T {
  process.env.TZ = zone
  try {
    return fn()
  } finally {
    if (original === undefined) delete process.env.TZ
    else process.env.TZ = original
  }
}

export const ZONES = ['America/Los_Angeles', 'Europe/Madrid', 'Asia/Tokyo', 'Pacific/Auckland']
