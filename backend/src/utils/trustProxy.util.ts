/**
 * Value for Express' "trust proxy" setting.
 *
 * - TRUST_PROXY=true: an outer reverse proxy sets X-Forwarded-For. Trust it.
 * - Bundled Caddy (default): Caddy overwrites X-Forwarded-For with the real
 *   peer address. Only trust the loopback hop, so clients can't spoof it.
 * - CADDY_DISABLED=true without TRUST_PROXY: the backend is reached directly.
 *   Trust nothing.
 */
export function resolveTrustProxy(
  env: NodeJS.ProcessEnv = process.env,
): boolean | string {
  if (env.TRUST_PROXY === "true") return true;
  if (env.CADDY_DISABLED === "true") return false;
  return "loopback";
}
