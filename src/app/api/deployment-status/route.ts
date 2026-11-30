export const dynamic = "force-dynamic";

const commit = process.env.NEXT_PUBLIC_BUILD_COMMIT_SHA;

export function GET() {
  if (!commit) {
    return Response.json(
      { error: "Cloudflare deployment commit SHA is unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json(
    { commit },
    { headers: { "Cache-Control": "no-store" } },
  );
}
