/** @type {import('next').NextConfig} */
const nextConfig = {
  // Uploaded MP3/image files and rendered MP4s are read from disk at request
  // time (see app/api/upload and app/api/render) and never bundled, so no
  // special webpack config is needed here.
  // @remotion/renderer/@remotion/bundler pick their native compositor/
  // browser binaries at runtime via dynamic require() based on the host
  // platform. Webpack can't statically resolve those branches (the other
  // platforms' optional packages aren't installed), so these must stay as
  // real Node `require`s instead of being bundled.
  serverExternalPackages: ["@remotion/renderer", "@remotion/bundler"],
};

module.exports = nextConfig;
