export const dynamic = "force-dynamic";

// Cloudflare Workers Builds passes its commit SHA through NEXT_PUBLIC_BUILD_COMMIT_SHA.
// Keep the Vercel fallback for deployments that still provide it at runtime.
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
