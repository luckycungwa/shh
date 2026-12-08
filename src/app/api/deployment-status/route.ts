export const dynamic = "force-dynamic";

// NEXT_PUBLIC_BUILD_COMMIT_SHA is inlined at build time from the host's
// commit variable (see next.config.js). SOURCE_COMMIT / GIT_COMMIT are also
// available at runtime, so the fallback keeps the endpoint useful if the
// inline value is missing.
const commit =
  process.env.NEXT_PUBLIC_BUILD_COMMIT_SHA ||
  process.env.SOURCE_COMMIT ||
  process.env.GIT_COMMIT ||
  "";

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
