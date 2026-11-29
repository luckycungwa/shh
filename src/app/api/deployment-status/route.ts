export const dynamic = "force-dynamic";

// Vercel exposes VERCEL_GIT_COMMIT_SHA at runtime. Cloudflare Workers Builds
// exposes WORKERS_CI_COMMIT_SHA during the build, so the Cloudflare build
// command passes it through NEXT_PUBLIC_BUILD_COMMIT_SHA for Next.js to inline.
const commit =
  process.env.NEXT_PUBLIC_BUILD_COMMIT_SHA ||
  process.env.VERCEL_GIT_COMMIT_SHA;

export function GET() {
  if (!commit) {
    return Response.json(
      { error: "Deployment commit SHA is unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json(
    { commit },
    { headers: { "Cache-Control": "no-store" } },
  );
}
