import path from "path";
import { bundle } from "@remotion/bundler";

// Bundling the Remotion project (webpack) takes a few seconds. We do it
// once per server process and reuse the result for every render request.
let bundlePromise: Promise<string> | null = null;

export const getServeUrl = (): Promise<string> => {
  if (!bundlePromise) {
    bundlePromise = bundle({
      entryPoint: path.join(process.cwd(), "remotion", "index.ts"),
      // Keep the webpack cache on disk so repeated `bundle()` calls across
      // dev-server reloads are fast too.
      onProgress: undefined,
    }).catch((err) => {
      // Allow retrying on the next request instead of caching a failure.
      bundlePromise = null;
      throw err;
    });
  }
  return bundlePromise;
};

/**
 * Path to a locally available headless Chrome/Chromium binary, if any.
 * Avoids Remotion trying to download its own browser (which may be
 * blocked by network egress rules in sandboxed environments). Falls back
 * to Remotion's default browser resolution when unset.
 */
export const getBrowserExecutable = (): string | undefined => {
  return process.env.REMOTION_BROWSER_EXECUTABLE || undefined;
};

/**
 * Chromium launch flags. `ignoreCertificateErrors` exists purely for
 * sandboxed dev environments that sit behind a TLS-intercepting proxy
 * (e.g. this project's own dev container) where the Google Fonts CDN
 * fails cert validation — it should stay OFF in normal use, so it's only
 * enabled via an explicit env var, never on by default.
 */
export const getChromiumOptions = () => ({
  ignoreCertificateErrors: process.env.REMOTION_IGNORE_CERT_ERRORS === "1",
});
